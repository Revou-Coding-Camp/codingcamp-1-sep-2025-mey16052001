const taskInput = document.getElementById("taskInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

let tasks = [];

// Tambah Task
function addTask() {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;

    if (taskText === "" || taskDate === "") {
        alert("Please enter both task and date.");
        return;
    }

    const task = { text: taskText, date: taskDate };
    tasks.push(task);

    taskInput.value = "";
    dateInput.value = "";

    renderTasks(tasks);
}

// Render Tasks
function renderTasks(taskArray) {
    taskList.innerHTML = "";

    if (taskArray.length === 0) {
        taskList.innerHTML = `<li id="emptyMessage" class="text-sm text-gray-400">No tasks added yet.</li>`;
        return;
    }

    taskArray.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = "flex justify-between items-center bg-gray-700 p-2 rounded-lg";

        li.innerHTML = `
      <span>${task.text} - <span class="text-gray-400">${task.date}</span></span>
      <button onclick="deleteTask(${index})" 
              class="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-lg text-sm">
        Delete
      </button>
    `;

        taskList.appendChild(li);
    });
}

// Hapus Task
function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks(tasks);
}

// Hapus Semua Task
function deleteAllTasks() {
    if (confirm("Are you sure you want to delete all tasks?")) {
        tasks = [];
        renderTasks(tasks);
    }
}

// Filter Task berdasarkan tanggal hari ini
function filterTasks() {
    if (tasks.length === 0) {
        alert("No tasks to filter.");
        return;
    }

    const today = new Date().toISOString().split("T")[0];
    const filtered = tasks.filter((task) => task.date === today);

    renderTasks(filtered);

    if (filtered.length === 0) {
        taskList.innerHTML = `<li class="text-sm text-gray-400">No tasks for today.</li>`;
    }
}