## Your answers 

You can find the executable codes here [0601](weekly0601.py)  
You can find the executable codes here [0602](weekly0602.py)   
  
---  
  
### 06-01. Remove a node from a one-way linked list  
  
```python
class Node:
    def __init__(self, value):
        self.value = value
        self.next = None


class LinkedList:
    def __init__(self):
        self.head = None


    def append(self, value):
        new_node = Node(value)

        if not self.head:
            self.head = new_node
            return

        current = self.head
        while current.next:
            current = current.next

        current.next = new_node


    def remove_node(self, value):

        if not self.head:
            return

        # if first node must be removed
        if self.head.value == value:
            self.head = self.head.next
            return

        current = self.head

        while current.next:
            if current.next.value == value:
                current.next = current.next.next
                return
            current = current.next

        print("Value not found")


    def display(self):

        current = self.head

        while current:
            print(current.value, end=" -> " if current.next else "")
            current = current.next

        print()


# Test
linked_list = LinkedList()

linked_list.append(1)
linked_list.append(2)
linked_list.append(3)

linked_list.remove_node(2)

linked_list.display()
```  
  
### 06-02. Remove a node from a doubly linked list  
  
```python
class DoublyNode:
    def __init__(self, value):
        self.value = value
        self.next = None
        self.prev = None


class DoublyLinkedList:
    def __init__(self):
        self.head = None


    def append(self, value):
        new_node = DoublyNode(value)

        if not self.head:
            self.head = new_node
            return

        current = self.head

        while current.next:
            current = current.next

        current.next = new_node
        new_node.prev = current


    def remove_node(self, value):

        current = self.head

        while current:

            if current.value == value:

                # case 1: first node
                if current.prev is None:
                    self.head = current.next
                    if self.head:
                        self.head.prev = None

                # case 2: last node
                elif current.next is None:
                    current.prev.next = None

                # case 3: middle node
                else:
                    current.prev.next = current.next
                    current.next.prev = current.prev

                return

            current = current.next

        print("Value not found")


    def display(self):

        current = self.head

        while current:
            print(current.value, end=" <-> " if current.next else "")
            current = current.next

        print()


# Test
doubly_linked_list = DoublyLinkedList()

doubly_linked_list.append(1)
doubly_linked_list.append(2)
doubly_linked_list.append(3)

doubly_linked_list.remove_node(2)

doubly_linked_list.display()
```  
  
### 06-03. Differences between one-way and double linked list  
  
A one-way linked list stores a reference only to the next node in the list.  
Traversal is possible only in one direction, from the first node to the last node.  
  
A two-way linked list (doubly linked list) stores references to both the next node and the previous node.
This allows traversal in both directions.  

Main differences  
  
- Singly linked list → one pointer (next)
- Doubly linked list → two pointers (next and prev)
- Singly linked list uses less memory
- Doubly linked list allows easier backward traversal and node removal