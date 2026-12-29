# Task 1  
```  
#!/bin/bash

read -p "Anna poistettavan tiedoston polku: " file

if [ -f "$file" ] && [ ! -s "$file" ]; then
    rm "$file"
    echo "Tiedosto poistettu."
else
    echo "Virhe: tiedosto ei ole tavallinen ja tyhjä."
fi 
```  
# Task 2  
```  
#!/bin/bash

if [ -e /etc/hosts ]; then
    echo "/etc/hosts available."
    if [ -w /etc/hosts ]; then
        echo "You have permission to edit the file"
    else
        echo "You dont have permission to edit the file"
    fi
else
    echo "/etc/hosts not available."
fi

```  
# Task 3  
```  
#!/bin/bash

if [ $# -eq 0 ]; then
    echo "Usage: $0 path1 [path2 ...]"
    exit 1
fi

for path in "$@"
do
    if [ -d "$path" ]; then
        echo "$path: directory"
    elif [ -f "$path" ]; then
        echo "$path: file"
    elif [ -e "$path" ]; then
        echo "$path: other"
    else
        echo "$path: does not exist"
    fi
done

```  
# Task 4  
```  
#!/bin/bash

read -p "Anna uusi käyttäjänimi: " username

if id -u "$username" >/dev/null 2>&1; then
    echo "Käyttäjä '$username' on jo olemassa."
    exit 1
fi

useradd -m -s /bin/bash "$username"

if [ $? -eq 0 ]; then
    echo "Käyttäjä '$username' luotu."
else
    echo "Virhe käyttäjän luonnissa."
fi

```  
# Task 5  
```  
#!/bin/bash

while true
do
    read -p "Valitse operaatio (+, -, *, /, exit): " op

    if [ "$op" = "exit" ]; then
        echo "Lopetetaan."
        break
    fi

    case "$op" in
        "+"|"-"|"*"|"/")
            read -p "Anna ensimmäinen luku: " a
            read -p "Anna toinen luku: " b
            if [ "$op" = "/" ] && [ "$b" -eq 0 ]; then
                echo "Virhe: nollalla jako ei sallittu."
                continue
            fi
            if [ "$op" = "+" ]; then
                result=$(( a + b ))
            elif [ "$op" = "-" ]; then
                result=$(( a - b ))
            elif [ "$op" = "*" ]; then
                result=$(( a * b ))
            elif [ "$op" = "/" ]; then
                result=$(( a / b ))
            fi
            echo "Tulos: $result"
            ;;
        *)
            echo "Tuntematon operaatio."
            ;;
    esac
done

```  

