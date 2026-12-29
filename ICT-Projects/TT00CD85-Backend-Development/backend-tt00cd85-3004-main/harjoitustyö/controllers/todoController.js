import { v4 as uuidv4 } from "uuid";
import fs from "fs";

const FILE = "./data.json";

const loadTodos = () => {
  return JSON.parse(fs.readFileSync(FILE));
};

const saveTodos = (data) => {
  fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
};

// GET
export const getTodos = (req, res) => {
  const todos = loadTodos();
  res.json(todos);
};

// POST
export const createTodo = (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ message: "Text required" });
  }

  const todos = loadTodos();

  const newTodo = {
    id: uuidv4(),
    text,
    done: false
  };

  todos.push(newTodo);
  saveTodos(todos);

  res.status(201).json(newTodo);
};

// PUT
export const updateTodo = (req, res) => {
  const todos = loadTodos();
  const todo = todos.find(t => t.id === req.params.id);

  if (!todo) {
    return res.status(404).json({ message: "Not found" });
  }

  todo.done = req.body.done;

  saveTodos(todos);
  res.json(todo);
};

// DELETE
export const deleteTodo = (req, res) => {
  let todos = loadTodos();

  todos = todos.filter(t => t.id !== req.params.id);

  saveTodos(todos);

  res.json({ message: "Deleted" });
};