const addBtn = document.getElementById("add-btn");
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const taskList = document.getElementById("task-list");
const sortBtn = document.getElementById("sort-btn");

// Load tasks from localStorage
window.onload = () => {
  const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => addTask(task.text, task.priority, task.completed));
};

// Function to add a task
function addTask(taskText, priority = "Medium", completed = false) {
  if (taskText === "") return;

  const li = document.createElement("li");

  const taskSpan = document.createElement("span");
  taskSpan.textContent = taskText;
  if (completed) taskSpan.classList.add("completed");

  // Priority label
  const prioritySpan = document.createElement("span");
  prioritySpan.textContent = priority;
  prioritySpan.classList.add("priority", priority.toLowerCase());

  // Toggle completion
  taskSpan.addEventListener("click", () => {
    taskSpan.classList.toggle("completed");
    saveTasks();
  });

  // Delete button
  const delBtn = document.createElement("button");
  delBtn.textContent = "❌";
  delBtn.addEventListener("click", () => {
    li.remove();
    saveTasks();
  });

  li.appendChild(taskSpan);
  li.appendChild(prioritySpan);
  li.appendChild(delBtn);

  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
}

// Save tasks to localStorage
function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#task-list li").forEach(li => {
    tasks.push({
      text: li.querySelector("span:first-child").textContent,
      priority: li.querySelector(".priority").textContent,
      completed: li.querySelector("span:first-child").classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task on button click
addBtn.addEventListener("click", () => {
  addTask(taskInput.value, prioritySelect.value);
});

// Add task on Enter key
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask(taskInput.value, prioritySelect.value);
  }
});

// Sort by Priority
sortBtn.addEventListener("click", () => {
  const items = Array.from(taskList.children);

  const priorityOrder = { "High": 1, "Medium": 2, "Low": 3 };

  items.sort((a, b) => {
    const p1 = a.querySelector(".priority").textContent;
    const p2 = b.querySelector(".priority").textContent;
    return priorityOrder[p1] - priorityOrder[p2];
  });

  taskList.innerHTML = "";
  items.forEach(item => taskList.appendChild(item));
  saveTasks();
});
