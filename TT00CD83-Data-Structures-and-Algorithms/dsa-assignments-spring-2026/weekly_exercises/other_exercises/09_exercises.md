# 09. Topic Exercises (Memory, performance)

These are **not added to the points for weekly exercises**, but are done during lesson. The topics are demanding, but the most important thing is to understand the principles.

## 09-01: Memory Usage

Python has several ways to store and manipulate data in array 
or dictionary format where items are located. 

Do a comparison of these common data types what kind of memory usage these have: 

1. `list`, 
2. `array`,  (reference: https://docs.python.org/3.13/library/array.html#array.array)
3. `tuple` and
4. `dict`.

Create arrays that have at least 100 000 items but use only simple data types like `int` or `str`.

* Extra: Is there any better data type option to use instead of these data types. 

```
last_item = 100000
# For example to create standard Python list with 100000 item
list_int = [i for i in range(last_item)]
# then initialize other types. 

# Memory usage with sys.getsizeof() funtion
print(f"Memory used by list of 100,000 ints: {sys.getsizeof(list_int)} bytes")
``` 

## 09-02: Algorithm Performance Comparison

Compare of algorithm execution efficiency of three search methods below in a loop with 100,000 integers in an array 
with values between 1 and 100,000 and with search a loop that is run 100 times.

```
def linear_search(lst, target):
    loops = 0
    for index, value in enumerate(lst):
        loops += 1
        if value == target:
            print(f"Number of loops: {loops}")
            return index
    print(f"Number of loops: {loops}")
    return -1


def binary_search(lst, target):
    left, right = 0, len(lst) - 1

    while left <= right:
        mid = (left + right) // 2
        if lst[mid] == target:
            return mid
        elif lst[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1


import math as math

#  Jump Search: a search algorithm for sorted arrays
def jump_search(lst, target):
    n = len(lst)
    step = int(math.sqrt(n))  
    prev = 0
    curr = step

    # Loop steps until a possible area is found
    while prev < n and lst[min(curr, n) - 1] < target:
        prev = curr
        curr += step
        if prev >= n:
            return -1

    # then linear search in the selected area
    while prev < min(curr, n) and lst[prev] < target:
        prev += 1

    if prev < n and lst[prev] == target:
        return prev

    return -1
```

You can create a test array with random integers using `random.randint()` function.

```
test_arr = sorted([random.randint(1, max_value) for _ in range(max_value)])
```

And then measure runtime efficiency of the algorithms with `time` class.

```
    start_time = time.time()
    # TODO: Do your operation that takes some time ...
    calculated_time = time.time() - start_time
```

See also results that would be expected with **Big O** notation:

* Linear Search: _O(n)_.
* Binary Search: _O(log n)_.
* Jump Search: _O(sqrt(n))_.

## 09-03: Memory Consumption

Find out tools and libraries to use to check memory consumption in your program during runtime.
Try at least some of them with any Python code you have developed before.
