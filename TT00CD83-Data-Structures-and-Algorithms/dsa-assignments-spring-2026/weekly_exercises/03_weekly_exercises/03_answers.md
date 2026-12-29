## Weekly exercises 3  
  
You can find the executable codes here [0301](weekly0301.py)  
You can find the executable codes here [0302](weekly0302.py)  
You can find the executable codes here [0303](weekly0303.py)  
  
---

### 03-01. Multiplication Table  
  
```python
def generate_multiplication_table(n):
    table = []

    for i in range(1, n + 1):
        row = []
        for j in range(1, n + 1):
            row.append(i * j)
        table.append(row)

    return table


n = int(input("Give table size n: "))

table = generate_multiplication_table(n)

for row in table:
    for value in row:
        print(f"{value:5}", end="")
    print()
```  
  
### 03-02. Search Algorithm Comparison  
  
```python
def linear_search(lst, target):
    loops = 0

    for i in range(len(lst)):
        loops += 1
        if lst[i] == target:
            print(f"Number of loops: {loops}")
            print(f"Linear search: The value {target} is found in the index {i}.")
            return

    print(f"Number of loops: {loops}")
    print("Value not found")


def binary_search(lst, target):
    loops = 0
    left = 0
    right = len(lst) - 1

    while left <= right:
        loops += 1
        mid = (left + right) // 2

        if lst[mid] == target:
            print(f"\nNumber of loops: {loops}")
            print(f"Binary search: The value {target} is found in index {mid}.")
            return
        elif lst[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    print("Value not found")


unsorted_list = [34, 7, 10, 17, 21, 5, 16, 75, 23, 32, 5, 62]

target = 23

linear_search(unsorted_list, target)

sorted_list = sorted(unsorted_list)

binary_search(sorted_list, target)
```  
* Extra question  
  
The maximum number of iterations depends on the size of the list.

- Linear search: at most n iterations, where n is the number of elements in the list.

- Binary search: at most log₂(n) iterations because the list is halved in each step.

You can test this quickly by creating lists of different sizes (for example 100, 1000, 10000 elements) and measuring how many loops each algorithm performs.  
  
### 03-03. Search with Card Deck
  
```python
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
```
