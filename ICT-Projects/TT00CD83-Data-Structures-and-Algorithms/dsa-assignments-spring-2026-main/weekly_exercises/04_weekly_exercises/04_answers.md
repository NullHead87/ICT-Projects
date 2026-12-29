## Weekly exercises 4  
  
You can find the executable codes here [0401](weekly0401.py)  
You can find the executable codes here [0402](weekly0402.py)  
  
  
---

### 04-01. Using Stack  
  
```python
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
```  
  
* extra question  

To copy the contents of a stack to another stack, you can iterate through the original stack and push each element into the new stack.  
Another simple method in Python is using list copying: ```new_stack = animal_stack.copy()``` This creates a new stack with the same elements as the original stack.  
  
### 04-02. Restaurant Queues  
  
```pytthon
from queue import Queue
import time

order_queue = Queue()


def add_order(order):
    order_queue.put(order)
    print(f"Order added: {order}")


def process_order():
    while not order_queue.empty():
        order = order_queue.get()
        print(f"Processing order: {order}")
        time.sleep(2)
        print(f"Completed order: {order}")


add_order("Pizza")
add_order("Burger")
add_order("Pasta")
add_order("Salad")

print("\nProcessing orders...\n")

process_order()
```  
  
### 04-03. Reflection task  
  
1. How do you implement priority for the orders?
Priority can be implemented using a priority queue, where urgent orders are processed before normal orders.

2. How orders can be prepared in parallel but completed at different times?
Orders can be prepared in parallel using multiple workers or threads. Preparation times may differ, so orders can finish in a different order than they arrived.

3. Can another data structure be used instead of a queue?
Yes. For example, a priority queue, list, or dictionary can be used depending on the needs of the ordering system.