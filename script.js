const addTaskBtn = document.getElementById("addTaskBtn");

const taskTitle = document.getElementById("taskTitle");
const taskPriority = document.getElementById("taskPriority");
const taskDeadline = document.getElementById("taskDeadline");
const taskNotes = document.getElementById("taskNotes");

const taskList = document.getElementById("taskList");
const allFilter = document.getElementById("allFilter");
const activeFilter = document.getElementById("activeFilter");
const completedFilter = document.getElementById("completedFilter");
const darkThemeBtn = document.getElementById("darkThemeBtn");
const subtleThemeBtn = document.getElementById("subtleThemeBtn");
const notification = document.getElementById("notification");
const editModal = document.getElementById("editModal");
const editTaskTitle = document.getElementById("editTaskTitle");
const editTaskNotes = document.getElementById("editTaskNotes");
const saveEditBtn = document.getElementById("saveEditBtn");
const cancelEditBtn = document.getElementById("cancelEditBtn");
const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

let tasks = [];
let currentFilter = "all";
let editingTaskIndex = null;
let notificationTimeout;

loadTasks();
loadTheme();
renderTasks();

addTaskBtn.addEventListener("click", addTask);
allFilter.addEventListener("click", function () {
    currentFilter = "all";
    renderTasks();
});
activeFilter.addEventListener("click", function () {
    currentFilter = "active";
    renderTasks();
});
completedFilter.addEventListener("click", function () {
    currentFilter = "completed";
    renderTasks();
});
darkThemeBtn.addEventListener("click", function () {
    setTheme("dark");
});
subtleThemeBtn.addEventListener("click", function () {
    setTheme("subtle");
});
saveEditBtn.addEventListener("click", saveEditedTask);
cancelEditBtn.addEventListener("click", closeEditModal);
editModal.addEventListener("click", function (event) {
    if (event.target === editModal) {
        closeEditModal();
    }
});
editTaskTitle.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        saveEditedTask();
    }

    if (event.key === "Escape") {
        closeEditModal();
    }
});

function addTask() {
    const title = taskTitle.value.trim();
    const priority = taskPriority.value;
    const deadline = taskDeadline.value;
    const notes = taskNotes.value.trim();

    if (title === "") {
        showNotification("Please enter a task title", "error");
        return;
    }

    if (priority === "") {
        showNotification("Please select a priority", "error");
        return;
    }

    if (deadline === "") {
        showNotification("Please select a deadline", "error");
        return;
    }

    const task = {
        title,
        priority,
        deadline,
        notes,
        completed: false
    };

    tasks.push(task);
    saveTasks();
    renderTasks();

    taskTitle.value = "";
    taskPriority.value = "";
    taskDeadline.value = "";
    taskNotes.value = "";

    showNotification("Task added successfully", "success");
}

function renderTasks() {
    taskList.innerHTML = "";
    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(function (task) {
            return !task.completed;
        });
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(function (task) {
            return task.completed;
        });
    }

    filteredTasks.forEach(function (task) {
        const index = tasks.indexOf(task);

        const li = document.createElement("li");
        li.classList.add(`priority-${task.priority}`);
        li.dataset.priority = task.priority;
        li.dataset.completed = task.completed;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <h3>
                ${task.completed ? "Done: " : ""}
                ${task.title}
            </h3>

            <p>Priority: ${task.priority}</p>

            <p>Deadline: ${task.deadline}</p>

            <p>Notes: ${task.notes || "No Notes"}</p>

            <button onclick="toggleTask(${index})">
                ${task.completed ? "Undo" : "Complete"}
            </button>

            <button onclick="deleteTask(${index})">
                Delete
            </button>

            <button onclick="editTask(${index})">
                Edit
            </button>
        `;

        taskList.appendChild(li);
    });

    updateStats();
    updateActiveFilter();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function setTheme(theme) {
    document.body.classList.remove("theme-dark", "theme-subtle");

    if (theme === "dark") {
        document.body.classList.add("theme-dark");
    } else {
        theme = "subtle";
        document.body.classList.add("theme-subtle");
    }


    localStorage.setItem("theme", theme);
    updateActiveTheme(theme);
}

function loadTheme() {
    const savedTheme = localStorage.getItem("theme") || "subtle";

    setTheme(savedTheme);
}

function updateActiveTheme(theme) {
    darkThemeBtn.classList.toggle("active", theme === "dark");
    subtleThemeBtn.classList.toggle("active", theme === "subtle");
}

function loadTasks() {
    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks !== null) {
        tasks = JSON.parse(savedTasks);
    }
}

function updateStats() {
    const completedCount = tasks.filter(function (task) {
        return task.completed;
    }).length;

    totalTasks.textContent = tasks.length;
    activeTasks.textContent = tasks.length - completedCount;
    completedTasks.textContent = completedCount;
}

function updateActiveFilter() {
    allFilter.classList.toggle("active", currentFilter === "all");
    activeFilter.classList.toggle("active", currentFilter === "active");
    completedFilter.classList.toggle("active", currentFilter === "completed");
}

function showNotification(message, type) {
    clearTimeout(notificationTimeout);

    notification.textContent = message;
    notification.className = `notification show ${type}`;

    notificationTimeout = setTimeout(function () {
        notification.className = "notification";
    }, 2600);
}

function editTask(index) {
    editingTaskIndex = index;
    editTaskTitle.value = tasks[index].title;
    editTaskNotes.value = tasks[index].notes;
    editModal.classList.add("show");
    editModal.setAttribute("aria-hidden", "false");
    editTaskTitle.focus();
}

function closeEditModal() {
    editingTaskIndex = null;
    editTaskTitle.value = "";
    editTaskNotes.value = "";
    editModal.classList.remove("show");
    editModal.setAttribute("aria-hidden", "true");
}

function saveEditedTask() {
    if (editingTaskIndex === null) {
        return;
    }

    const newTitle = editTaskTitle.value.trim();

    if (newTitle === "") {
        showNotification("Task title cannot be empty", "error");
        return;
    }

    tasks[editingTaskIndex].title = newTitle;
    tasks[editingTaskIndex].notes = editTaskNotes.value.trim();

    saveTasks();
    renderTasks();
    closeEditModal();
    showNotification("Task updated successfully", "success");
}
