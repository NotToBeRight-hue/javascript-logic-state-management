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

console.log(tasks);

taskTitle.value = "";
taskPriority.value = "";
taskDeadline.value = "";
taskNotes.value = "";

alert("Task Added Successfully");

}
