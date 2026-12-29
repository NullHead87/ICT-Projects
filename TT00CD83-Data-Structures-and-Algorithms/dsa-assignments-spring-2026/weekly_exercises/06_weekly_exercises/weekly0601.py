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