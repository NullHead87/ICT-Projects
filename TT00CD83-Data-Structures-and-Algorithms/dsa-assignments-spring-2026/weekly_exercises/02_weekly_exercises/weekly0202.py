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