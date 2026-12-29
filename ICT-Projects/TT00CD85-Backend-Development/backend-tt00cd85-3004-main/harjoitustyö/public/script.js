const API = "http://localhost:3000/todos";

async function fetchTodos() {
  const res = await fetch(API);
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(todo => {
    const li = document.createElement("li");

    li.innerHTML = `
  <span class="todo-text ${todo.done ? "done" : ""}">
    ${todo.text} ${todo.done ? "✔" : ""}
  </span>
  <div class="actions">
    <button class="toggle-btn" onclick="toggle('${todo.id}', ${todo.done})">
      Valmis
    </button>
    <button class="delete-btn" onclick="removeTodo('${todo.id}')">
      Poista
    </button>
  </div>
`;

    list.appendChild(li);
  });
}

async function addTodo() {
  const input = document.getElementById("todoInput");

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });

  input.value = "";
  fetchTodos();
}

async function toggle(id, done) {
  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done: !done })
  });

  fetchTodos();
}

async function removeTodo(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  fetchTodos();
}

fetchTodos();