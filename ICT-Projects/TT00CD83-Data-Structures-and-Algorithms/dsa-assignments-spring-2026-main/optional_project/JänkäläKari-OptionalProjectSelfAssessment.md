
# Data Structures and Algorithms Optional Project  
## Self-Assessment and Documentation Template

>*This document serves both as the **project documentation** and the **student’s self‑assessment** for the Data Structures and Algorithms optional project. It includes the project description, implementation details, performance analysis, and your own evaluation of the project. It guides to evaluate your project work based on objectives, implementation, performance, documentation, and learning.*

* Keep verbal self-assessments short and concise. 
* Points can be floating point numbers.
* Use Markdown format


### 1. Project Title
*Comparison of List and Dictionary Data Structures in Python.*

---

## 2. Project Description  
- The purpose of this project was to compare two Python data structures: List and Dictionary   
- The program stores student records containing id, name and email using both data structures.  
Basic operations such as add, insert, delete and search were implemented for both.    
- The reason choosing these structures was their simplicity and relevance in Python.  
Lists represent sequantial data storage, while dictionaries allow efficient key based acces.  

---

## 3. Achievement of Objectives
- The orogonal goal of comparing two data structures and implementing their basic operations was achieved.    
- All required features were impelemnted: add, insert, delete, searc, performance comparison.   
- The selected dara structures were appropriate for demonstrating differences in effiency.

**Self‑assessment (0–2 points): 2**  
The objectives were fully met and all required features were implemented succefully.

---

## 4. Technical Implementation & Code Quality
- The code is modular and divided into functions for clarity.  
Each operation is implemented seperately for both dara structures.    
- Basic commenting was added to explain the functionality  
- The algorithms are correctly implemented: list uses linear search and dictionary uses key-based lookup.

**Self‑assessment (0–2 points): 2**  
The code works correctly amd is readable.  
Basic modular structure and functions were used.  
Some minor improvements such as better input validation and error handling could be added.  

---

## 5. Performance & Complexity Analysis
- The performance of search operations was measured using Python's `timeit` module.
- The programm compared list search(linear, O(n)) and dictionary (average O(1))
- Result showed that dictionary search is significantly faste than list search when dataset is large.   


**Self‑assessment (0–1 points): 1**  
Performance was measured and analyzed clearly.

---

## 6. Documentation

- The project includes
    - Explanation of data structures
    - Description of operations
    - Performance comparison
The documentation is clear and easy to understand.
 

**Self‑assessment (0–1 points): 1**  
Documentation is sufficient and understandable.

---

## 7. Reflection & Work Process
This project helped to undestand the practical differences between list and dictionary data structures.  
What went well:
- Implementation was straightfowarded
- Performance comparison clearly showed differences
What was difficult:
- Debugging small errors in the code
- Ensuring correct function structure and scope
Problems were solved by testibg and fixing errors step by step

**Self‑assessment (0–1 points): 1**  
The learning process was clear and effective

---

## 8. Sources and Use of AI
List:
- https://docs.python.org/3/
- Lecture examples and exercises from the course
- Course materials 
- AI was used to assist in debugging the code.  
For example, AI was used to identify and fix errors related to variable scope and function structure (such as correcting misplaced return statements and fixing NameError issues).

**Self‑assessment (0–1 points): 1**  
There is a large amount of learning material available online, and an important skill is knowing how to find and use relevant information effectively.

---

## Total Self‑Assessment Points  
*Sum the total points for items 3-8.*

**Your total (0–8 points): 8**  


---

## Appendix

### Performance test result  

```=== PERFORMANCE TEST ===
List search time: 0.200438 seconds
Dictionary search time: 0.000063 seconds
List search was 3171.49 times slower thanb dictionary search.```

