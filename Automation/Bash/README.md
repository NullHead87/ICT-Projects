# Reading records in Bash

[read-cars.sh](read-cars.sh) reads a headerless file with four semicolon-separated fields per line. [cars.csv](cars.csv) contains two synthetic examples.

```bash
bash read-cars.sh cars.csv
```

The first record describes a blue Fjord Aurora from 2022. The parser assumes plain fields without embedded delimiters or line breaks. It is a short exercise in input checks, field splitting and iteration.

[Back to portfolio](../../README.md)
