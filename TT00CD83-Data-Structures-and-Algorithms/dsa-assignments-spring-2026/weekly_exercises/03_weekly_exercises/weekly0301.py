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