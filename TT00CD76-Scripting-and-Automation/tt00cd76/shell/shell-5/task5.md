# Task 1  
```  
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
# Task 2  
```  
#!/bin/bash

if [ $# -ne 1 ]; then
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

```  
# Task 3  
```  
 #!/bin/bash

if [ $# -ne 1 ]; then
    echo "Usage: $0 cars.csv"
    exit 1
fi

file="$1"

add_entry() {
    echo "$1" >> "$file"
}

read -p "Manufacturer: " man
read -p "Model: " model
read -p "Color: " color
read -p "Year: " year

entry="${man};${model};${color};${year}"
add_entry "$entry"

```  
# Task 4  
```  
#!/bin/bash

if [ $# -ne 2 ]; then
    echo "Usage: $0 new_port new_index_file"
    exit 1
fi

conf="example.conf"

change_conf() {
    local port="$1"
    local page="$2"
    sed -i "0,/\<80\>/s//${port}/" "$conf"
    sed -i "0,/\<80\>/s//${port}/" "$conf"
    sed -i "0,/index\.html/s//${page}/" "$conf"
}

change_conf "$1" "$2"

```  
# Task 5  
```  
#!/bin/bash

file="superhero.json"

while true
do
    echo "Heroes:"
    jq -r '.members[].name' "$file"
    echo
    read -p "Valitse toiminto (powers/identity/exit): " action

    if [ "$action" = "exit" ]; then
        break
    fi

    read -p "Anna sankarin nimi täsmälleen listalta: " hero

    case "$action" in
        powers)
            jq -r --arg hero "$hero" '.members[] | select(.name==$hero) | .powers[]' "$file"
            ;;
        identity)
            jq -r --arg hero "$hero" '.members[] | select(.name==$hero) | .secretIdentity' "$file"
            ;;
        *)
            echo "Tuntematon toiminto."
            ;;
    esac

    echo
done

```  

