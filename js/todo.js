// To-do list that is saved in the browser with localStorage.
"use strict";

const STORAGE_KEY = "portfolio-todos";
const todoForm = document.querySelector("#todo-form");
const todoInput = document.querySelector("#todo-input");
const todoList = document.querySelector("#todo-list");
const todoCount = document.querySelector("#todo-count");

let todos = loadTodos();

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return []; // storage blocked or data damaged: start with an empty list
  }
}

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    // The list still works, it just will not be remembered
  }
}

function render() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const item = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.setAttribute("aria-label", `Mark "${todo.text}" as done`);
    checkbox.addEventListener("change", () => {
      todo.done = checkbox.checked;
      update();
    });

    const text = document.createElement("span");
    text.textContent = todo.text; // textContent never runs typed HTML
    text.classList.toggle("done", todo.done);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "link-button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => {
      todos.splice(index, 1);
      update();
    });

    item.append(checkbox, text, remove);
    todoList.append(item);
  });

  const left = todos.filter((todo) => !todo.done).length;
  todoCount.textContent = `${left} ${left === 1 ? "task" : "tasks"} left`;
}

function update() {
  saveTodos();
  render();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (text === "") return;

  todos.push({ text: text, done: false });
  todoInput.value = "";
  update();
});

render();
