let tasks = [];
let filter = "all";

function renderTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";
  let filteredTasks = tasks;
  if (filter === "completed") {
    filteredTasks = tasks.filter(t => t.completed);
  } else if (filter === "pending") {
    filteredTasks = tasks.filter(t => !t.completed);
  }
  filteredTasks.forEach((task, idx) => {
    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";
    li.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} onclick="toggleComplete(${idx})" />
      <span>${task.title}</span>
      <span class="due">Due: ${task.dueDate ? new Date(task.dueDate).toLocaleString() : "N/A"}</span>
      <span class="priority">Priority: ${task.priority}</span>
      <button onclick="editTask(${idx})">Edit</button>
      <button onclick="deleteTask(${idx})">Delete</button>
    `;
    taskList.appendChild(li);
  });
  document.getElementById("taskCount").textContent = `Tasks: ${filteredTasks.length}`;
}

document.getElementById("addTaskBtn").onclick = function () {
  const title = document.getElementById("title").value.trim();
  const dueDate = document.getElementById("dueDate").value;
  const priority = document.getElementById("priority").value;
  if (!title) return alert("Please enter a task title.");
  tasks.push({ title, dueDate, priority, completed: false });
  document.getElementById("title").value = "";
  document.getElementById("dueDate").value = "";
  renderTasks();
};

window.toggleComplete = function (idx) {
  tasks[idx].completed = !tasks[idx].completed;
  renderTasks();
};

window.deleteTask = function (idx) {
  if (confirm("Delete this task?")) {
    tasks.splice(idx, 1);
    renderTasks();
  }
};

window.editTask = function (idx) {
  const task = tasks[idx];
  const newTitle = prompt("Edit title:", task.title);
  if (newTitle !== null && newTitle.trim() !== "") {
    task.title = newTitle.trim();
    renderTasks();
  }
};

document.getElementById("showAll").onclick = function () {
  filter = "all";
  renderTasks();
};
document.getElementById("showCompleted").onclick = function () {
  filter = "completed";
  renderTasks();
};
document.getElementById("showPending").onclick = function () {
  filter = "pending";
  renderTasks();
};

renderTasks();