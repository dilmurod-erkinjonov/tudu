let currentPage = "daily";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");
const tabs = document.querySelectorAll(".tab");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentPage = tab.dataset.page;
    loadTasks();
  });
});

addBtn.addEventListener("click", addTask);

function addTask() {
  if (taskInput.value === "") return;

  const tasks = getTasks();
  tasks.push({ text: taskInput.value, done: false });
  localStorage.setItem(currentPage, JSON.stringify(tasks));

  taskInput.value = "";
  loadTasks();
}

function loadTasks() {
  taskList.innerHTML = "";
  const tasks = getTasks();

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;

    span.addEventListener("click", () => {
      task.done = !task.done;
      localStorage.setItem(currentPage, JSON.stringify(tasks));
      loadTasks();
    });

    const del = document.createElement("button");
    del.textContent = "🗑";
    del.className = "delete";
    del.onclick = () => {
      tasks.splice(index, 1);
      localStorage.setItem(currentPage, JSON.stringify(tasks));
      loadTasks();
    };

    li.appendChild(span);
    li.appendChild(del);
    taskList.appendChild(li);
  });
}

function getTasks() {
  return JSON.parse(localStorage.getItem(currentPage)) || [];
}

loadTasks();
