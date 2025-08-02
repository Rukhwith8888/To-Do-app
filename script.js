document.addEventListener("DOMContentLoaded", loadTasks);
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// ADD Task
addTaskBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (text) {
    const task = { id: Date.now(), text: text };
    addToDOM(task);
    saveToStorage(task);
    taskInput.value = "";
  }
});

// SAVE to localStorage
function saveToStorage(task) {
  const tasks = getFromStorage();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// LOAD tasks from localStorage on page load
function loadTasks() {
  const tasks = getFromStorage();
  tasks.forEach(addToDOM);
}

// GET task array from localStorage
function getFromStorage() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// ADD task to DOM
function addToDOM(task) {
  const li = document.createElement("li");
  li.setAttribute("data-id", task.id);
  li.innerHTML = `
    <span>${task.text}</span>
    <button class="edit">Edit</button>
    <button class="delete">Delete</button>
  `;
  
  // Edit Task
  li.querySelector(".edit").addEventListener("click", () => {
    const newText = prompt("Edit task:", task.text);
    if (newText && newText.trim() !== "") {
      task.text = newText.trim();
      updateTask(task);
    }
  });

 

  // Delete Task
  li.querySelector(".delete").addEventListener("click", () => {
    if (confirm("Delete this task?")) {
      deleteTask(task.id);
      li.remove();
    }
  });

  taskList.appendChild(li);
}

// UPDATE Task
function updateTask(updatedTask) {
  let tasks = getFromStorage();
  tasks = tasks.map((task) =>
    task.id === updatedTask.id ? updatedTask : task
  );
  localStorage.setItem("tasks", JSON.stringify(tasks));
  refreshList();
}

// DELETE Task
function deleteTask(id) {
  let tasks = getFromStorage();
  tasks = tasks.filter((task) => task.id !== id);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// REFRESH List
function refreshList() {
    taskList.innerHTML = "";
    loadTasks();
}

/*
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${task}</span>
      <div class="btn-group">
        <button class="btn-edit" onclick="editTask(${index})">Edit</button>
        <button class="btn-delete" onclick="deleteTask(${index})">Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
} 

function addTask() {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (task) {
    tasks.push(task);
    saveTasks();
    renderTasks();
    input.value = "";
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

// function editTask(index) {
//   const newTask = prompt("Edit the task:", tasks[index]);
//   if (newTask) {
//     tasks[index] = newTask.trim();
//     saveTasks();
//     renderTasks();
//   }
// }

renderTasks();*/