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