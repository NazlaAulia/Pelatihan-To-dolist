document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("todo-form");
  const title = document.getElementById("title");
  const desc = document.getElementById("desc");
  const date = document.getElementById("date");
  const todoList = document.getElementById("todo-list");

  let todos = [];

  function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <div>
          <b>${todo.title}</b><br>
          ${todo.desc}<br>
          <small>${todo.date}</small>
        </div>
        <button class="delete-btn">X</button>
      `;

      li.querySelector(".delete-btn").addEventListener("click", () => {
        todos.splice(index, 1);
        renderTodos();
      });

      todoList.appendChild(li);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!title.value.trim()) return;

    todos.push({
      title: title.value,
      desc: desc.value,
      date: date.value
    });

    form.reset();
    renderTodos();
  });

});
