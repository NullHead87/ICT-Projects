# Reading records in Bash

- [Directory inventory](count-entries.sh) · `bash count-entries.sh . ..` counts visible entries for each directory.
- [Integer operations](integer-math.sh) · `bash integer-math.sh 12 4` calculates the sum, difference and product.

## CSV exercise


[read-cars.sh](read-cars.sh) reads a headerless file with four semicolon-separated fields per line. [cars.csv](cars.csv) contains two synthetic examples.

```bash
bash read-cars.sh cars.csv
```

The first record describes a blue Fjord Aurora from 2022. The parser assumes plain fields without embedded delimiters or line breaks. It is a short exercise in input checks, field splitting and iteration.

[Back to portfolio](../../../README.md)
