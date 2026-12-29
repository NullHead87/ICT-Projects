#!/bin/bash

if [ $# -ne 1 ] || [ ! -r "$1" ]; then
    echo "Usage: $0 cars.csv"
    exit 1
fi

file="$1"
line=1

while IFS=';' read -r man model color year
do
    echo "--- Line $line ---"
    echo "Manufacturer: $man"
    echo "Model: $model"
    echo "Color: $color"
    echo "Year: $year"
    line=$((line + 1))
done < "$file"
