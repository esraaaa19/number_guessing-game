import random
import secrets
import socket
import threading
import time
import uuid

from flask import Flask, jsonify, request, send_from_directory, session

app = Flask(__name__, static_folder="static", static_url_path="")
app.secret_key = secrets.token_hex(16)

lock = threading.Lock()
games = {}   # play with computer: game id -> game
rooms = {}   # play with a friend: room code -> room

CHARACTERS = ("goat", "lamb", "cat", "dog")
CODE_LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ"


def error(message, status=400):
    return jsonify({"error": message}), status


def valid_number(value):
    return isinstance(value, int) and not isinstance(value, bool) and 1 <= value <= 100


@app.get("/")
def index():
    return send_from_directory("static", "index.html")


@app.get("/api/lan")
def lan_address():
    """The computer's address on your Wi-Fi, so a friend can open the room link."""
    ip = "127.0.0.1"
    try:
        probe = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        probe.connect(("10.255.255.255", 1))  # nothing is actually sent
        ip = probe.getsockname()[0]
        probe.close()
    except OSError:
        pass
    return jsonify({"ip": ip})


# ---------------------------------------------------------------
# Play with the computer
# ---------------------------------------------------------------
@app.post("/api/new")
def new_game():
    game_id = str(uuid.uuid4())
    games[game_id] = {"secret": random.randint(1, 100), "attempts": 0}
    session["game_id"] = game_id
    return jsonify({"message": "New game started"})


@app.post("/api/guess")
def make_guess():
    game = games.get(session.get("game_id"))
    if game is None:
        return error("Start a new game first.")

    data = request.get_json(silent=True) or {}
    guess = data.get("guess")
    if not valid_number(guess):
        return error("Enter a whole number from 1 to 100.")

    game["attempts"] += 1

    if guess < game["secret"]:
        result = "low"
    elif guess > game["secret"]:
        result = "high"
    else:
        result = "correct"

    return jsonify({"result": result, "attempts": game["attempts"]})


# ---------------------------------------------------------------
# Play with a friend
# ---------------------------------------------------------------
def new_code():
    while True:
        code = "".join(random.choice(CODE_LETTERS) for _ in range(4))
        if code not in rooms:
            return code


def make_player(name, char):
    name = str(name or "").strip()[:14] or "Player"
    return {
        "id": secrets.token_hex(8),
        "name": name,
        "char": char if char in CHARACTERS else "goat",
        "secret": None,
    }


def prune_old_rooms():
    cutoff = time.time() - 3 * 3600
    for code in [c for c, r in rooms.items() if r["created"] < cutoff]:
        del rooms[code]


def find_member(code, pid):
    """Return (room, my index, error message)."""
    room = rooms.get(str(code or "").upper())
    if room is None:
        return None, None, "Room not found."
    for i, player in enumerate(room["players"]):
        if player["id"] == pid:
            return room, i, None
    return room, None, "You are not in this room."


@app.post("/api/room/create")
def room_create():
    data = request.get_json(silent=True) or {}
    with lock:
        prune_old_rooms()
        code = new_code()
        player = make_player(data.get("name"), data.get("char"))
        rooms[code] = {
            "created": time.time(),
            "players": [player],
            "status": "waiting",   # waiting -> setup -> playing -> over
            "turn": 0,
            "winner": None,
            "guesses": [[], []],   # guesses[i] = guesses made BY player i
        }
    return jsonify({"room": code, "pid": player["id"]})


@app.post("/api/room/join")
def room_join():
    data = request.get_json(silent=True) or {}
    code = str(data.get("room") or "").upper()
    with lock:
        room = rooms.get(code)
        if room is None:
            return error("Room not found. Ask your friend for a new link.", 404)
        if len(room["players"]) >= 2:
            return error("This room is already full.")
        player = make_player(data.get("name"), data.get("char"))
        room["players"].append(player)
        room["status"] = "setup"
    return jsonify({"room": code, "pid": player["id"]})


@app.post("/api/room/secret")
def room_secret():
    data = request.get_json(silent=True) or {}
    secret = data.get("secret")
    with lock:
        room, me, err = find_member(data.get("room"), data.get("pid"))
        if err:
            return error(err, 404)
        if room["status"] != "setup":
            return error("You can't pick a number right now.")
        if not valid_number(secret):
            return error("Pick a whole number from 1 to 100.")
        if room["players"][me]["secret"] is not None:
            return error("You already locked in your number.")

        room["players"][me]["secret"] = secret
        if all(p["secret"] is not None for p in room["players"]):
            room["status"] = "playing"
            room["turn"] = random.randint(0, 1)   # random who starts
    return jsonify({"ok": True})


@app.post("/api/room/guess")
def room_guess():
    data = request.get_json(silent=True) or {}
    guess = data.get("guess")
    with lock:
        room, me, err = find_member(data.get("room"), data.get("pid"))
        if err:
            return error(err, 404)
        if room["status"] != "playing":
            return error("The game isn't running.")
        if room["turn"] != me:
            return error("Wait for your turn.")
        if not valid_number(guess):
            return error("Enter a whole number from 1 to 100.")

        target = room["players"][1 - me]["secret"]
        if guess == target:
            result = "correct"
        elif guess < target:
            result = "low"
        else:
            result = "high"

        room["guesses"][me].append({"guess": guess, "result": result})
        if result == "correct":
            room["status"] = "over"
            room["winner"] = me
        else:
            room["turn"] = 1 - me
    return jsonify({"result": result})


@app.post("/api/room/rematch")
def room_rematch():
    data = request.get_json(silent=True) or {}
    with lock:
        room, me, err = find_member(data.get("room"), data.get("pid"))
        if err:
            return error(err, 404)
        if room["status"] == "over":
            for player in room["players"]:
                player["secret"] = None
            room["guesses"] = [[], []]
            room["winner"] = None
            room["status"] = "setup"
    return jsonify({"ok": True})


@app.get("/api/room/state")
def room_state():
    with lock:
        room, me, err = find_member(request.args.get("room"), request.args.get("pid"))
        if err:
            return error(err, 404)

        mine = room["players"][me]
        other = room["players"][1 - me] if len(room["players"]) == 2 else None

        state = {
            "status": room["status"],
            "me": {
                "name": mine["name"],
                "char": mine["char"],
                "locked": mine["secret"] is not None,
                "secret": mine["secret"],
            },
            "opponent": None if other is None else {
                "name": other["name"],
                "char": other["char"],
                "locked": other["secret"] is not None,
            },
            "turn": "me" if room["turn"] == me else "opponent",
            "myGuesses": list(room["guesses"][me]),
            "theirGuesses": list(room["guesses"][1 - me]),
            "winner": None,
        }
        if room["status"] == "over":
            state["winner"] = "me" if room["winner"] == me else "opponent"
            state["secrets"] = {"me": mine["secret"], "opponent": other["secret"]}
        return jsonify(state)


if __name__ == "__main__":
    # host="0.0.0.0" lets a friend on the same Wi-Fi reach your game
    app.run(host="0.0.0.0", port=5000, debug=True, use_debugger=False)