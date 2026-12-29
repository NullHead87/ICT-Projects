## Weekly exercises 5

You can find the executable codes here [0501](weekly0501.py)  
You can find the executable codes here [0502](weekly0502.py)  
You can find the executable codes here [0503](weekly0503.py)  
  
---  
  
### 05-01. Filtering Environment Variables  

```python  
import os

keys_to_filter = [
    "OS",
    "PATH",
    "USERPROFILE",
    "HOMEPATH",
    "NUMBER_OF_PROCESSORS"
]

for key in keys_to_filter:
    value = os.environ.get(key)

    if value:
        print(f"{key}: {value[:80]}")  
```  
  
### 05-02. Dictionary Program  
  
```python
dictionary = {
    "kissa": "cat",
    "koira": "dog",
    "maa": "country",
    "kieli": "language",
    "aikasarja": "time series",
    "tila": "status",
    "tuote": "product",
    "palvelin": "server",
    "salasana": "password"
}

while True:
    word = input("Give a Finnish Word> ")

    if word == "exit":
        print("Exit.")
        break

    if word in dictionary:
        print(dictionary[word])
    else:
        print("Word not found.")
```  
  
* Extra  
```python
dictionary = {
    "kissa": "cat",
    "koira": "dog",
    "maa": "country",
    "kieli": "language",
    "aikasarja": "time series",
    "tila": "status",
    "tuote": "product",
    "palvelin": "server",
    "salasana": "password"
}

reverse_dictionary = {v: k for k, v in dictionary.items()}

while True:
    word = input("Give a word (fi/en)> ")

    if word == "exit":
        print("Exit.")
        break

    if word in dictionary:
        print(dictionary[word])
    elif word in reverse_dictionary:
        print(reverse_dictionary[word])
    else:
        print("Word not found.")
```  
  
### 05-03. Dictionaries in List
  
```python
first_names = ['Linux', 'Anders', 'Larry', 'Guido', 'Rasmus', 'Pekka', 'Grace', 'Dennis', 'Bjarne']
last_names = ['Torvalds', 'Hejlsberg', 'Wall', 'Von Rossum', 'Lerdorf', 'Klärck', 'Hopper', 'Ritchie', 'Stroustrup']
langs = ['Linux', 'C#', 'Perl', 'Python', 'PHP', 'Robot Framework', 'COBOL', 'C', 'C++']


people = []

for i in range(len(first_names)):
    person = {
        "name": f"{last_names[i]}, {first_names[i]}",
        "language": langs[i]
    }
    people.append(person)


sorted_by_language = sorted(people, key=lambda x: x["language"])

print("Sorted by language:")
print(sorted_by_language)


sorted_by_name_reverse = sorted(people, key=lambda x: x["name"], reverse=True)

print("\nReversed by name:")
print(sorted_by_name_reverse)
```