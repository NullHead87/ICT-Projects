
# This is the extra version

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