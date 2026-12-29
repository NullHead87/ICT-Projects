# 07. Topic Exercises (Trees, Optional)

These are **not added to the points for weekly exercises**, but are done during lesson. The topics are demanding, but the most important thing is to understand the principles.

## 07-01: Trie Tree

A trie tree is used for efficient string storage and retrieval.

* `TrieNode` saves individual characters
* There already implemented `Trie` (prefix tree) data structure. 
* There is also insert function that inserts a word into the `Trie`.

Test the trie tree by creating a `display()` method to display the contents of the Trie for verification of the inserted content.

* it also recursively calls `_print_trie()`

```python
class TrieNode:
    def __init__(self):
        # Initialize an array of 26 elements to None (for each letter a-z)
        self.children = [None] * 26
        self.is_end_of_word = False  # Flag to mark the end of a word


class Trie:
    def __init__(self):

        self.root = TrieNode()

    def _char_to_index(self, ch):
        return ord(ch) - ord('a')

    def insert(self, word: str):
        current_node = self.root

        for char in word:
            index = self._char_to_index(char)

            # If the corresponding node does not exist, create a new TrieNode
            if current_node.children[index] is None:
                current_node.children[index] = TrieNode()

            # Move to the next node
            current_node = current_node.children[index]

        # After inserting all characters, mark the current node as the end of the word
        current_node.is_end_of_word = True

    def _print_trie(self, node, word=''):
        # TODO: Define how to stop/return if end of the word
        # TODO: Iterate 26 characters and recursively show the child nodes
        pass

    def display(self):
        # self._print_trie(...)
        pass

        
        
trie = Trie()
trie.insert("hello")
trie.insert("help")
trie.insert("trie")
trie.insert("tree")
# Plus other words with same first letters can be added
# trie.display()
```

## 07-02: TrieNode with characters

* Now **07-01** solution shows only indexes _0-26_ as a child nodes in `TrieNode` class.
* Try to add character (with `char` property) to `TrieNode` class to show also the character when you debug nodes in the tree.  

recursive call in `_print_trie()` should be now like this:

```
self._print_trie(node.children[i], word + node.children[i].char)
```

## 07-03: Trie Tree with Scandinavian characters (dictionary based)

Implement support in Trie tree to Scandinavian characters 'å', 'ä' and 'ö' also.

Hint! Use a dictionary (`dict`) data structure instead of a fixed-size array for children to handle any characters more easily in the TrieNode class. 