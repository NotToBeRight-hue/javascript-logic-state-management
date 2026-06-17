const addTaskBtn = document.getElementById("addTaskBtn");

const taskTitle = document.getElementById("taskTitle");
const taskPriority = document.getElementById("taskPriority");
const taskDeadline = document.getElementById("taskDeadline");
const taskNotes = document.getElementById("taskNotes");

let tasks = [];

addTaskBtn.addEventListener("click", addTask);
console.log("addTask started");
function addTask() {

const title = taskTitle.value.trim();
const priority = taskPriority.value;
const deadline = taskDeadline.value;
const notes = taskNotes.value.trim();

if (title === "") {
    alert("Please enter a task title");
    return;
}

if (priority === "") {
    alert("Please select a priority");
    return;
}

if (deadline === "") {
    alert("Please select a deadline");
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
renderTasks();

console.log(tasks);

taskTitle.value = "";
taskPriority.value = "";
taskDeadline.value = "";
taskNotes.value = "";

alert("Task Added Successfully");

}
function renderTasks() {
taskList.innerHTML = "";

tasks.forEach(function(task, index) {

    const li = document.createElement("li");

    li.innerHTML = `
        <h3>
        ${task.completed ? "✓ " : ""}
        ${task.title}
        </h3>

        <p>Priority: ${task.priority}</p>

        <p>Deadline: ${task.deadline}</p>

        <p>Notes: ${task.notes || "No Notes"}</p>

        <button onclick="deleteTask(${index})">
            Delete
        </button>
    

    taskList.appendChild(li);

});


}
function deleteTask(index) {

    tasks.splice(index, 1);

    renderTasks();

}
<button onclick="toggleTask(${index})">
    Complete
</button>   
function toggleTask(index) {
    function toggleTask(index) {

    tasks[index].completed =
        !tasks[index].completed;

    renderTasks();
}

}

const li = document.createElement("li");
li.textContent = task.title;
taskList.appendChild(li);