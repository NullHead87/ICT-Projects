# Task 1  
```bash
#!/bin/bash

file="animal.txt"

while true
do
    read -p "Anna arvo (exit lopettaa): " val
    if [ "$val" = "exit" ]; then
        break
    fi
    echo "$val" >> "$file"
done

while read -r line
do
    echo "$line"
done < "$file"
```
