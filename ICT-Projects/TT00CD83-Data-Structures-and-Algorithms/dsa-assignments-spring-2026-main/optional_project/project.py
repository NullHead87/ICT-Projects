import timeit

def create_students_list(n):
    students = []
    #create n student records into a list
    for i in range(n):
        students.append({
            "id": i,
            "name": f"Student{i}",
            "email": f"student{i}@example.com"
        })
    return students

def create_students_dict(n):
    students = {}
    # create n student recors ibto a dictionary using id as key
    for i in range(n):
        students[i] = {
            "name": f"Student{i}",
            "email": f"student{i}@example.com"
        }
    return students

# List operations

def list_add(student_list, student):
    #add new student ti the end of the list
    student_list.append(student)

def list_insert(student_list, index, student):
    # insert new student to a specific index in the list
    student_list.insert(index, student)

def list_delete(student_list, student_id):
    # delete student ny id from the list
    for i, student in enumerate(student_list):
        if student["id"] == student_id:
            del student_list[i]
            return True
    return False

def list_search(student_list, student_id):
    # search student by id from list using linear search
    for student in student_list:
        if student["id"] == student_id:
            return student
    return None

# Dictionary operations

def dict_add(student_dict, student_id, student_data):
    # add new student by using id as dictionary key
    student_dict[student_id] = student_data

def dict_insert(student_dict, student_id, student_data):
    #inser is practically the same as add in a dictionary
    student_dict[student_id] = student_data

def dict_delete(student_dict, student_id):
    #delete student by key fron dict
    if student_id in student_dict:
        del student_dict[student_id]
        return True
    return False

def dict_search(student_dict, student_id):
    # search directly by key
    return student_dict.get(student_id, None)

def basic_demo():
    print("=== BASIC DEMO ===")

    #create a small demo data
    student_list = create_students_list(5)
    student_dict = create_students_dict(5)

    # example student for add
    new_student_list = {"id":99, "name": "Kari", "email": "test@example.com"}
    new_student_dict = {"name": "Test Student", "email": "test@example.com"}

    #add new student to both data structures
    list_add(student_list, new_student_list)
    dict_add(student_dict, 99, new_student_dict)

    print("\nList after add:")
    print(student_list)

    print("\nDictionary after add:")
    print(student_dict)

    # example student for insert
    inserted_student_list = {"id": 55, "name": "Tapio Rautalapio", "email": "tapio@example.com"}
    inserted_student_dict = {"name": "Tapio Rautalapio", "email": "tapio@example.com"}

    # insetr student into both structures
    list_insert(student_list, 1, inserted_student_list)
    dict_insert(student_dict, 55, inserted_student_dict)

    print("\nList after insert:")
    print(student_list)

    print("\nDictionary after insetr:")
    print(student_dict)

    # search same id from both structures
    print("\nSearch id 99 from list:")
    print(list_search(student_list, 99))

    print("\nSearch id 99 from dictionary:")
    print(dict_search(student_dict, 99))

    # delete the same student from both structures
    list_delete(student_list, 99)
    dict_delete(student_dict, 99)
    
    print("\nList after delete:")
    print(student_list)

    print("\nDictionary after delete:")
    print(student_dict)
    

def measure_search_performance():
    print("\n=== PERFORMANCE TEST ===")

    n = 10000
    target_id = n - 1

    # create larger data for performance testing
    students_list = create_students_list(n)
    students_dict = create_students_dict(n)

    # measure list search time
    list_time = timeit.timeit(
        lambda: list_search(students_list, target_id),
        number=1000
    )

    # measure dict search time
    dict_time = timeit.timeit(
        lambda: dict_search(students_dict, target_id),
        number=1000
    )

    print(f"List search time: {list_time:.6f} seconds")
    print(f"Dictionary search time: {dict_time:.6f} seconds")

    # compare how many times slower list search is
    if dict_time > 0:
        print(f"List search was {list_time / dict_time:.2f} times slower thanb dictionary search.")

def main():
    basic_demo()
    measure_search_performance()

if __name__ == "__main__":
    main() 


