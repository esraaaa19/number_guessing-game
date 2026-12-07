import random

secret_number = random.randint(1, 100)
attempts = 0

while True:
    try:
        guess = int(input("Guess a number between 1 and 100: "))
    except ValueError:
        print("Enter a whole number.")
        continue

    if not 1 <= guess <= 100:
        print("Pick a number from 1 to 100.")
        continue

    attempts += 1

    if guess < secret_number:
        print("Too low!")
    elif guess > secret_number:
        print("Too high!")
    else:
        print("Correct! Attempts:", attempts)
        break