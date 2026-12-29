# Task 1  
```  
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
# Task 2  
```  
#!/bin/bash

count_objects() {
    local count
    count=$(ls -1 | wc -l)
    echo "$count"
}

count_objects

```  
# Task 3  
``` 
#!/bin/bash

count_objects() {
    local dir count
    dir="$1"
    count=$(ls -1 "$dir" 2>/dev/null | wc -l)
    echo "$count"
}

read -p "Anna hakemiston polku: " dir

if [ -d "$dir" ]; then
    count_objects "$dir"
else
    echo "Ei ole hakemisto."
fi

```  
# Task 4  
```  
#!/bin/bash

count_objects() {
    local paths=("$@")
    local dir count
    for dir in "${paths[@]}"
    do
        if [ -d "$dir" ]; then
            count=$(ls -1 "$dir" 2>/dev/null | wc -l)
            echo "$dir: $count"
        else
            echo "$dir: ei ole hakemisto"
        fi
    done
}

read -p "Anna hakemistojen polut välilyönneillä eroteltuna: " -a paths

count_objects "${paths[@]}"

```  
# Task 5  
```  
#!/bin/bash

add() {
    echo $(( $1 + $2 ))
}

sub() {
    echo $(( $1 - $2 ))
}

mul() {
    echo $(( $1 * $2 ))
}

div() {
    echo $(( $1 / $2 ))
}

while true
do
    read -p "Valitse operaatio (+, -, *, /, exit): " op

    if [ "$op" = "exit" ]; then
        echo "Lopetetaan."
        break
    fi

    read -p "Anna ensimmäinen luku: " a
    read -p "Anna toinen luku: " b

    case "$op" in
        "+")
            result=$(add "$a" "$b")
            ;;
        "-")
            result=$(sub "$a" "$b")
            ;;
        "*")
            result=$(mul "$a" "$b")
            ;;
        "/")
            if [ "$b" -eq 0 ]; then
                echo "Virhe: nollalla jako ei sallittu."
                continue
            fi
            result=$(div "$a" "$b")
            ;;
        *)
            echo "Tuntematon operaatio."
            continue
            ;;
    esac

    echo "Tulos: $result"
done

```  

