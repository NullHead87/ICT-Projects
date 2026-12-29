## Weekly exercises 1  
  
You can find the executable codes here [0101](weekly0101.py)  
You can find the executable codes here [0102](weekly0102.py) 
  
---

### 01-01. Byte, Kilobyte, Megabyte, Gigabyte converter  
  
```python
bytes_in = int(input("Give your input in bytes>"))

kb = bytes_in / (2**10)
mb = bytes_in / (2**20)
gb = bytes_in / (2**30)

print(f"bytes\t\t {bytes_in} B")
print(f"Kilobytes\t {kb:.6f} KB")
print(f"Megabytes\t {mb:.6f} MB")
print(f"Gigabytes\t {gb:.6f} GB")  
```  
  
### 01-02. Grade calculator  
  
```python
def read_int_in_range(prompt, min_val, max_val):
    while True:
        try:
            val = int(input(prompt))  # try converting input to integer
            if min_val <= val <= max_val: # accept only allowed range
                return val
        except ValueError:  # user entered text instead of number
            pass
        print(f"Invalid input. Give an integer in range {min_val}-{max_val}.")


exam = read_int_in_range("How many exam points did you get (0-24)?", 0, 24)
assign = read_int_in_range("How many assignment points did you get (0-12)?", 0, 12)

total = exam + assign

if 32 <= total <= 36:
    grade = 5
elif 28 <= total < 32:
    grade = 4
elif 24 <= total < 28:
    grade = 3
elif 18 <= total < 24:
    grade = 2
elif 15 <= total < 18:
    grade = 1
else:
    grade = 0

print(f"With total points {total}, the final grade was {grade}")  
```  
### Extra question  

Errors and such as negative numbers or non-numeric values are handled using:  
- `try/except ValueError` -> prevents program crash id the user types lettrs  
- range check `min_val <= val <= max_val` -> rejects negative or too large values  
- `while True` loop -> asks input again until a valid value is given  
Thi ensures the program always recieves correct numeric input.  
  
### 01-03. Create Study Algorithm  
  
**Inputs**
- weekly learning materials
- assignment instructions
- available study time

**Output**
- completed weekly exercises
- completed assignments
- updated repository

**Algorithm**

1. Start at the beginning of the week.
2. Read the weekly learning material.
3. Write a short task list for the week.
4. Reserve study time in calendar.
5. For each task:
    - implement the solution
    - run the code
    - fix errors until it works
6. Save the solution to the repository.
7. Update README and points file.
8. End when all weekly tasks are completed.

**Finiteness**
The algorithm ends when all weekly tasks are completed.

**Efficiency**
Tasks are solved one by one to avoid wasting time.
