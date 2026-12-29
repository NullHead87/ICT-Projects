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