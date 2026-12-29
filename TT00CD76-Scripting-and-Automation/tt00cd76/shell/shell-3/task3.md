# Task 1  
```bash
#!/bin/bash

values=()

while true
do
    read -p "Anna arvo (exit lopettaa): " input
    if [ "$input" = "exit" ]; then
        break
    fi
    values+=("$input")
done

for i in "${!values[@]}"
do
    echo "$i: ${values[$i]}"
done
```
