let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks",JSON.stringify(tasks));
}

function updateProgress(){

let completed = tasks.filter(t=>t.completed).length;
let percent = tasks.length ? (completed/tasks.length)*100 : 0;

document.getElementById("progressBar").style.width = percent + "%";
}

function renderTasks(){

const list = document.getElementById("taskList");
list.innerHTML="";

tasks.forEach((task,index)=>{

const li=document.createElement("li");

const left=document.createElement("div");

left.innerHTML=`
${task.text}
<br>
<span class="deadline">⏰ ${task.deadline || "No deadline"}</span>
`;

if(task.completed) left.classList.add("completed");

left.onclick=()=>{
tasks[index].completed=!tasks[index].completed;
saveTasks();
renderTasks();
}

const del=document.createElement("button");
del.textContent="X";
del.className="delete-btn";

del.onclick=(e)=>{
e.stopPropagation();
tasks.splice(index,1);
saveTasks();
renderTasks();
}

li.appendChild(left);
li.appendChild(del);
list.appendChild(li);

});

updateProgress();
}

function addTask(){

let text=document.getElementById("taskInput").value;
let deadline=document.getElementById("deadline").value;

if(text===""){
alert("Enter task");
return;
}

tasks.push({
text:text,
deadline:deadline,
completed:false
});

document.getElementById("taskInput").value="";
document.getElementById("deadline").value="";

saveTasks();
renderTasks();
}

function searchTask(){

let filter=document.getElementById("searchInput").value.toLowerCase();
let items=document.querySelectorAll("li");

items.forEach(item=>{
item.style.display=item.textContent.toLowerCase().includes(filter)
? "flex":"none";
});

}

function toggleDarkMode(){
document.body.classList.toggle("dark");
}

renderTasks();

function checkDeadlines(){

let now = new Date().getTime();

tasks.forEach(task=>{

if(task.deadline){

let deadline = new Date(task.deadline).getTime();

if(deadline-now < 60000 && !task.completed){
alert("Reminder: "+task.text);
}

}

});

}

setInterval(checkDeadlines,30000);