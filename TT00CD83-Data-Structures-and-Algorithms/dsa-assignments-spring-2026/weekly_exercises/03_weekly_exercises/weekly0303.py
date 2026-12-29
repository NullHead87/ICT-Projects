def linear_search(deck, target):
    loops = 0

    for i in range(len(deck)):
        loops += 1
        if deck[i] == target:
            print(f"Linear search: found {target} at index {i}")
            print(f"Number of loops: {loops}")
            return


def binary_search(deck, target):
    left = 0
    right = len(deck) - 1
    loops = 0

    while left <= right:
        loops += 1
        mid = (left + right) // 2

        if deck[mid] == target:
            print(f"Binary search: found {target} at index {mid}")
            print(f"Number of loops: {loops}")
            return
        elif deck[mid] < target:
            left = mid + 1
        else:
            right = mid - 1


# define suit order
suits = ["Clubs", "Diamonds", "Hearts", "Spades"]

# define card values
values = ["A", "2", "3", "4", "5", "6", "7",
          "8", "9", "10", "J", "Q", "K"]

# create deck
deck = []

for suit in suits:
    for value in values:
        deck.append(f"{value} of {suit}")

# target card
target = "Q of Hearts"

# linear search (deck can be unsorted)
linear_search(deck, target)

# binary search requires sorted deck
sorted_deck = sorted(deck)

binary_search(sorted_deck, target)