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