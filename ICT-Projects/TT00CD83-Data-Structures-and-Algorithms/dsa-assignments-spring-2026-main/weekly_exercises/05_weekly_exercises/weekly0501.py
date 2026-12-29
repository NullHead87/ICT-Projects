import os

keys_to_filter = [
    "OS",
    "PATH",
    "USERPROFILE",
    "HOMEPATH",
    "NUMBER_OF_PROCESSORS"
]

for key in keys_to_filter:
    value = os.environ.get(key)

    if value:
        print(f"{key}: {value[:80]}")