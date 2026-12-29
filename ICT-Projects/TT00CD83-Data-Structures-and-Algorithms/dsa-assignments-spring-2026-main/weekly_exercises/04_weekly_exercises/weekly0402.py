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