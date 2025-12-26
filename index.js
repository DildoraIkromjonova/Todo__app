const API = "https://692eaf5d91e00bafccd4d6a2.mockapi.io/TodoList";

const todoList = document.getElementById("todoList");
const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");

document.addEventListener("DOMContentLoaded", getTodos);
addBtn.addEventListener("click", addTodo);

async function getTodos() {
  try {
    const res = await fetch(API);
    const data = await res.json();

    todoList.innerHTML = "";
    data.forEach(todo => renderTodo(todo));
  } catch (error) {
    console.log("GET ERROR:", error);
  }
}

async function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;

  try {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: text })
    });

    todoInput.value = "";
    getTodos();
  } catch (error) {
    console.log(error);
  }
}

async function deleteTodo(id) {
  try {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    getTodos();
  } catch (error) {
    console.log(error);
  }
}

function startEdit(todo) {
  const li = document.getElementById(`todo-${todo.id}`);

  const input = document.createElement("input");
  input.type = "text";
  input.value = todo.title;

  const saveBtn = document.createElement("button");
  saveBtn.textContent = "Save";
  saveBtn.className = "edit";

  li.innerHTML = "";
  li.append(input, saveBtn);

  saveBtn.addEventListener("click", async () => {
    const newText = input.value.trim();
    if (!newText) return;

    try {
      await fetch(`${API}/${todo.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newText })
      });

      getTodos();
    } catch (error) {
      console.log(error);
    }
  });
}

function renderTodo(todo) {
  const li = document.createElement("li");
  li.id = `todo-${todo.id}`;

  const span = document.createElement("span");
  span.textContent = todo.title;

  const actions = document.createElement("div");
  actions.className = "actions";

  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.className = "edit";
  editBtn.addEventListener("click", () => startEdit(todo));

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

  actions.append(editBtn, deleteBtn);
  li.append(span, actions);
  todoList.appendChild(li);
}
renderTodo()