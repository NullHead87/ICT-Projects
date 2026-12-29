## Weekly exercises 2  
  
You can find the executable codes here [0201](weekly0201.py)  
You can find the executable codes here [0202](weekly0202.py)      
  
### 02-01. Command Line Arguments  
  
```python
import sys

sys.argv = ["scriptname", "1", "5", "10", "aa", "bee", "cee"]

args = sys.argv[1:]

combined = ""

for i in range(len(args)):
    combined += args[i]
    if i < len(args) - 1:
        combined += ","

print(combined)
```  
  
### 02-02. Combine Multiple Lists  
  
```python
list_1 = [1, 2, 3, 4, 5]
list_2 = [5, 4, 3, 2, 10]
list_3 = [None, 'a', 'b', 'c', 'd']

combined_list = []

for item in list_1:
    combined_list.append(item)

for item in list_2:
    combined_list.append(item)

for item in list_3:
    combined_list.append(item)

print(combined_list)
```
  
* Extra question

Unique values can be collected by checking whether the value already exists in the list before adding it.

This can be done by going through the list and adding an element to the new list only if it is not already present.  
This prevents duplicates and keeps only one instance of each value.  
  
### 02-03. Compare different arrays  
  
Python provides several data structures that store elements sequentially. Three common types are list, array, and tuple.  

1. List

- mutable

- can contain different data types

- most commonly used structure in Python

Use case: general programming and storing dynamic collections.

2. Array

- mutable

- elements must be the same type

- more memory efficient for numeric data

Use case: storing large amounts of numeric data efficiently.

3. Tuple

- immutable (cannot be changed after creation)

- ordered

- can contain different data types

Use case: storing fixed values that should not change.

### Practical difference

Yes, there are practical differences:

list is flexible and widely used

array is efficient for numeric data

tuple is useful for fixed and unchanging data.


* Return tasks as source code (.py) or text file (.txt), depending on the exercise