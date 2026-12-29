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