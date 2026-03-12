const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

loadTasks();

addBtn.addEventListener("click", addTask);

function addTask(){

let taskText = taskInput.value.trim();

if(taskText === ""){
alert("Enter a task");
return;
}

createTaskElement(taskText);

saveTask(taskText);

taskInput.value="";

}

function createTaskElement(task){

let li = document.createElement("li");

let span = document.createElement("span");
span.innerText = task;

span.addEventListener("click", function(){
span.classList.toggle("completed");
});

let del = document.createElement("span");
del.innerText = "X";
del.className = "delete";

del.addEventListener("click", function(){
li.remove();
removeTask(task);
});

li.appendChild(span);
li.appendChild(del);

taskList.appendChild(li);

}

function saveTask(task){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.push(task);

localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks(){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(task => createTaskElement(task));

}

function removeTask(task){

let tasks = JSON.parse(localStorage.getItem("tasks"));

tasks = tasks.filter(t => t !== task);

localStorage.setItem("tasks", JSON.stringify(tasks));

}