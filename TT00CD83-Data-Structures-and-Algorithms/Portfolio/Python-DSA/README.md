# List and dictionary lookup

[benchmark.py](benchmark.py) creates synthetic student records and demonstrates operations on a list and a dictionary. Run from this directory with Python 3.

```bash
python3 benchmark.py
```

The timing section repeats a lookup 1,000 times for the last ID in 10,000 records. A linear search must walk the list to its final element. Dictionary lookup uses the ID directly as a key.

The comparison deliberately favors dictionary lookup. It excludes construction cost, memory use and different positions in the list. The timing ratio varies by machine and should not be generalized to all workloads.

[Back to portfolio](../../../README.md)
