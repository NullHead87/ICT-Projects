animal_stack = []

animal_stack.append('cat')
animal_stack.append('dog')
animal_stack.append('rabbit')
animal_stack.append('tiger')
animal_stack.append('lion')
animal_stack.append('elephant')

print("Original stack:")
print(animal_stack)

print("\nNumber of animals in stack:", len(animal_stack))


new_stack = []

for _ in range(3):
    new_stack.append(animal_stack.pop())


print("\nOriginal stack:")
print(animal_stack)

print("\nNew stack:")
print(new_stack)


while animal_stack:
    animal_stack.pop()

while new_stack:
    new_stack.pop()