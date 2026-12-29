# Task 1  
```  
#!/bin/bash

if [ $# -ne 2 ]; then
    echo "Usage: $0 number1 number2"
    exit 1
fi

num1="$1"
num2="$2"

sum=$(( num1 + num2 ))
diff=$(( num1 - num2 ))
prod=$(( num1 * num2 ))

echo "Addition:       $num1 + $num2 = $sum"
echo "Substraction:   $num1 - $num2 = $diff"
echo "Multiplication: $num1 * $num2 = $prod"  
```  
# Task 2  
```  
#!/bin/bash

read -p "Anna uuden tiedoston nimi : " basename
today=$(date +%F)
filename="${basename}_${today}"
touch "$HOME/$filename"
echo "$HOME/$filename"  
```  
# Task 3  
```  
#!/bin/bash

read -p "Anna hakemiston polku: " dir

if [ ! -d "$dir" ]; then
    echo "Virhe: ei hakemisto"
    exit 1
fi

count=$(ls -1 "$dir" 2>/dev/null | wc -l)
echo "$count"  
```  
# Task 4  
```  
#!/bin/bash

if [ $# -ne 3 ]; then
    echo "Usage: $0 file1 file2 file3"
    exit 1
fi

rm -f "$HOME/$1" "$HOME/$2" "$HOME/$3"

echo "i deleted the following files: $1,$2,$3"  
```  
# Task 5  
```  
#!/bin/bash

if [ $# -ne 3 ]; then
    echo "Usage: $0 file1 file2 file3"
    exit 1
fi

rm -f "$HOME/$1" "$HOME/$2" "$HOME/$3"

echo "i deleted the following files: $1,$2,$3"
```  

