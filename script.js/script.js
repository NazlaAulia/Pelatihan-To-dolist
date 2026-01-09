document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("todo-form");
  const title = document.getElementById("title");
  const desc = document.getElementById("desc");
  const date = document.getElementById("date");
  const todoList = document.getElementById("todo-list");

  const filterAll = document.getElementById("filter-all");
  const filterActive = document.getElementById("filter-active");
  const filterCompleted = document.getElementById("filter-completed");

  let todos = [];
  let currentFilter = "all";

  function renderTodos() {
    todoList.innerHTML = "";

    let data = todos;

    if (currentFilter === "active") {
      data = todos.filter(t => !t.completed);
    }

    if (currentFilter === "completed") {
      data = todos.filter(t => t.completed);
    }

    data.forEach(todo => {
      const li = document.createElement("li");
      li.innerHTML = `
        <b>${todo.title}</b><br>
        ${todo.desc}<br>
        <small>${todo.date}</small>
      `;
      todoList.appendChild(li);
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    todos.push({
      title: title.value,
      desc: desc.value,
      date: date.value,
      completed: false
    });

    form.reset();
    renderTodos();
  });

  filterAll.onclick = () => {
    currentFilter = "all";
    renderTodos();
  };

  filterActive.onclick = () => {
    currentFilter = "active";
    renderTodos();
  };

  filterCompleted.onclick = () => {
    currentFilter = "completed";
    renderTodos();
  };

  renderTodos();
});
