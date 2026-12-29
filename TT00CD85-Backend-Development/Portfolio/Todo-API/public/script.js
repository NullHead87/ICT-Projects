const API = "/todos";
const errorBox = document.getElementById('error');
async function request(url, options) {
  errorBox.textContent = '';
  try {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error();
    return response;
  } catch {
    errorBox.textContent = 'Pyyntö epäonnistui. Tarkista palvelin ja yritä uudelleen.';
    return null;
  }
}

async function fetchTodos() {
  const res = await request(API);
  if (!res) return;
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(todo => {
    const li = document.createElement("li");

    const label = document.createElement('span');
    label.className = todo.done ? 'todo-text done' : 'todo-text';
    label.textContent = todo.text + (todo.done ? ' ✔' : '');
    const buttons = document.createElement('div');
    buttons.className = 'actions';
    for (const [title, cls, fn] of [
      ['Valmis', 'toggle-btn', () => toggle(todo.id, todo.done)],
      ['Poista', 'delete-btn', () => removeTodo(todo.id)]
    ]) {
      const button = document.createElement('button');
      button.textContent = title;
      button.className = cls;
      button.onclick = fn;
      buttons.append(button);
    }
    li.append(label, buttons);
    list.appendChild(li);
  });
}

async function addTodo() {
  const input = document.getElementById("todoInput");

  if (!input.value.trim()) {
    errorBox.textContent = 'Kirjoita tehtävän nimi.';
    return;
  }
  const saved = await request(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: input.value })
  });

  if (!saved) return;
  input.value = "";
  if (saved) await fetchTodos();
}

async function toggle(id, done) {
  const saved = await request(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ done: !done })
  });

  if (saved) await fetchTodos();
}

async function removeTodo(id) {
  const saved = await request(`${API}/${id}`, { method: "DELETE" });
  if (saved) await fetchTodos();
}

fetchTodos();
