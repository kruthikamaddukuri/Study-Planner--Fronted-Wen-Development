let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskList = document.getElementById("taskList");
const addTaskBtn = document.getElementById("addTaskBtn");

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = "task" + (task.completed ? " done" : "");

    li.innerHTML = `
      <span>${task.title} <small>⏰ ${task.dueDate}</small></span>
      <div>
        <button class="btn" onclick="toggleComplete(${index})">✔</button>
        <button class="btn" onclick="deleteTask(${index})">❌</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const title = document.getElementById("title").value.trim();
  const dueDate = document.getElementById("dueDate").value;

  if (title === "" || dueDate === "") {
    alert("Please fill all fields!");
    return;
  }

  const newTask = {
    title,
    dueDate,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  document.getElementById("title").value = "";
  document.getElementById("dueDate").value = "";
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

addTaskBtn.addEventListener("click", addTask);

renderTasks();
