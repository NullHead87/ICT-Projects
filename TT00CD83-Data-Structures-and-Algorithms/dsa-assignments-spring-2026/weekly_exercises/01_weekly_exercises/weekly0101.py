bytes_in = int(input("Give your input in bytes>"))

kb = bytes_in / (2**10)
mb = bytes_in / (2**20)
gb = bytes_in / (2**30)

print(f"bytes\t\t {bytes_in} B")
print(f"Kilobytes\t {kb:.6f} KB")
print(f"Megabytes\t {mb:.6f} MB")
print(f"Gigabytes\t {gb:.6f} GB")