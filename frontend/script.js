let todos = [];

function renderTodos() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    list.innerHTML += `
      <li>
        ${todo}
        <button onclick="deleteTodo(${index})">Delete</button>
      </li>
    `;
  });
}

function addTodo() {
  const input = document.getElementById("todoInput");
  if (input.value.trim() === "") return;

  todos.push(input.value);
  input.value = "";
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}