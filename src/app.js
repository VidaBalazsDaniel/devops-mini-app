import { createTaskStore } from "./task-store.js";

const storageKey = "devops-taskboard-tasks";
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-title");
const list = document.querySelector("#task-list");
const filterButtons = document.querySelectorAll("[data-filter]");
const status = document.querySelector("#status");

function loadTasks() {
  try {
    const storedTasks = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    return Array.isArray(storedTasks) ? storedTasks : [];
  } catch {
    return [];
  }
}

const store = createTaskStore(loadTasks());
let activeFilter = "all";

function saveTasks() {
  localStorage.setItem(storageKey, JSON.stringify(store.list()));
}

function render() {
  const tasks = store.list(activeFilter);
  list.replaceChildren();

  for (const task of tasks) {
    const item = document.createElement("li");
    item.className = task.completed ? "task task--completed" : "task";

    const toggleButton = document.createElement("button");
    toggleButton.className = "task__toggle";
    toggleButton.type = "button";
    toggleButton.textContent = task.completed ? "✓" : "";
    toggleButton.setAttribute("aria-label", `${task.title} állapotának módosítása`);
    toggleButton.addEventListener("click", () => {
      store.toggle(task.id);
      saveTasks();
      render();
    });

    const title = document.createElement("span");
    title.className = "task__title";
    title.textContent = task.title;

    const removeButton = document.createElement("button");
    removeButton.className = "task__remove";
    removeButton.type = "button";
    removeButton.textContent = "Törlés";
    removeButton.addEventListener("click", () => {
      store.remove(task.id);
      saveTasks();
      render();
    });

    item.append(toggleButton, title, removeButton);
    list.append(item);
  }

  const activeCount = store.list("active").length;
  status.textContent = `${activeCount} nyitott feladat`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  try {
    store.add(input.value);
    saveTasks();
    input.value = "";
    render();
  } catch (error) {
    status.textContent = error.message;
  }
});

for (const button of filterButtons) {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    for (const candidate of filterButtons) {
      candidate.classList.toggle("filter--active", candidate === button);
    }
    render();
  });
}

render();
