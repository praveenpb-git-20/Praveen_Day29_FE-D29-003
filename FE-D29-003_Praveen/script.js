// Dynamic Admin Dashboard JavaScript
// Data Storage
let users = JSON.parse(localStorage.getItem("users")) || [];
let revenues = JSON.parse(localStorage.getItem("revenues")) || [];
let projects = JSON.parse(localStorage.getItem("projects")) || [];
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//DOM Elements
// Dashboard Cards
const usersCount = document.getElementById("usersCount");
const revenueCount = document.getElementById("revenueCount");
const projectsCount = document.getElementById("projectsCount");
const tasksCount = document.getElementById("tasksCount");

// Tables
const usersTable = document.getElementById("usersTable");
const revenueTable = document.getElementById("revenueTable");
const projectsTable = document.getElementById("projectsTable");
const tasksTable = document.getElementById("tasksTable");

// Forms
const userForm = document.getElementById("userForm");
const revenueForm = document.getElementById("revenueForm");
const projectForm = document.getElementById("projectForm");
const taskForm = document.getElementById("taskForm");

// Save Data
function saveData(){
    localStorage.setItem("users",JSON.stringify(users));
    localStorage.setItem("revenues",JSON.stringify(revenues));
    localStorage.setItem("projects",JSON.stringify(projects));
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

// Update Dashboard Cards
function updateDashboard(){
    usersCount.textContent =users.length;
    let totalRevenue =revenues.reduce((total,item)=>total + Number(item.amount),0);
    revenueCount.textContent = "$" + totalRevenue.toLocaleString();
    projectsCount.textContent = projects.length;
    let pendingTasks = tasks.filter(task=>task.completed===false).length;
    tasksCount.textContent = pendingTasks;
}

// USERS
function renderUsers(){
    usersTable.innerHTML="";
    if(users.length===0){
        usersTable.innerHTML=
        `
        <tr>
        <td colspan="3"
        class="empty">
        No users added
        </td>
        </tr>
        `;
        return;
    }

    users.forEach((user,index)=>{
        usersTable.innerHTML +=
        `
        <tr>
        <td>
        ${user.name}
        </td>
        <td>
        ${user.email}
        </td>
        <td>
        <button
        class="action-btn delete-btn"
        onclick="deleteUser(${index})">
        Delete
        </button>
        </td>
        </tr>
        `;
    });
}

userForm.addEventListener("submit",function(e){
    e.preventDefault();
    users.push({
        name:
        document.getElementById("userName").value,
        email:
        document.getElementById("userEmail").value
    });
    saveData();
    renderAll();
    userForm.reset();
});

function deleteUser(index){
    users.splice(index,1);
    saveData();
    renderAll();
}

// REVENUE
function renderRevenue(){
    revenueTable.innerHTML="";
    if(revenues.length===0){
        revenueTable.innerHTML=
        `
        <tr>
        <td colspan="3"
        class="empty">
        No revenue added
        </td>
        </tr>
        `;
        return;
    }

    revenues.forEach((item,index)=>{
        revenueTable.innerHTML +=
        `
        <tr>
        <td>
        ${item.description}
        </td>
        <td>
        $${item.amount}
        </td>
        <td>
        <button
        class="action-btn delete-btn"
        onclick="deleteRevenue(${index})">
        Delete
        </button>
        </td>
        </tr>
        `;
    });
}

revenueForm.addEventListener("submit",function(e){
e.preventDefault();
revenues.push({
amount: document.getElementById("revenueAmount").value,
description: document.getElementById("revenueDescription").value
});
saveData();
renderAll();
revenueForm.reset();
});

function deleteRevenue(index){
revenues.splice(index,1);
saveData();
renderAll();
}

// PROJECTS
function renderProjects(){
projectsTable.innerHTML="";
if(projects.length===0){
projectsTable.innerHTML=
`
<tr>
<td colspan="4"
class="empty">
No projects added
</td>
</tr>
`;
return;
}

projects.forEach((project,index)=>{
projectsTable.innerHTML +=
`
<tr>
<td>
${project.name}
</td>
<td>
${project.manager}
</td>
<td>
${project.status}
</td>
<td>
<button
class="action-btn delete-btn"
onclick="deleteProject(${index})">
Delete
</button>
</td>
</tr>
`;
});
}

projectForm.addEventListener(
"submit",
function(e){
e.preventDefault();
projects.push({
name: document.getElementById("projectName").value,
manager: document.getElementById("projectManager").value,
status: document.getElementById("projectStatus").value
});
saveData();
renderAll();
projectForm.reset();
});

function deleteProject(index){
projects.splice(index,1);
saveData();
renderAll();
}

// TASKS
function renderTasks(){
tasksTable.innerHTML="";
if(tasks.length===0){
tasksTable.innerHTML=
`
<tr>
<td colspan="3"
class="empty">
No tasks added
</td>
</tr>
`;
return;
}

tasks.forEach((task,index)=>{
tasksTable.innerHTML +=
`
<tr>
<td>
${task.name}
</td>
<td>
${task.completed
?"Completed"
:"Pending"}
</td>
<td>
<button
class="action-btn complete-btn"
onclick="completeTask(${index})">
Done
</button>
<button
class="action-btn delete-btn"
onclick="deleteTask(${index})">
Delete
</button>
</td>
</tr>
`;
});
}

taskForm.addEventListener("submit",
function(e){
e.preventDefault();
tasks.push({
name: document.getElementById("taskName").value,
completed:false
});
saveData();
renderAll();
taskForm.reset();
});

function completeTask(index){
tasks[index].completed=true;
saveData();
renderAll();
}

function deleteTask(index){
tasks.splice(index,1);
saveData();
renderAll();
}

// Search
document.getElementById("searchInput").addEventListener("keyup",function(){
let value = this.value.toLowerCase();
document.querySelectorAll("tbody tr").forEach(row=>{
row.style.display = row.innerText.toLowerCase().includes(value)?"":"none";
});
});

// Mobile Sidebar
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

// Open / Close sidebar button
menuBtn.addEventListener("click", (e)=>{
    e.stopPropagation();
    sidebar.classList.toggle("active");
});

// Close sidebar when clicking outside
document.addEventListener("click",(e)=>{
    if(
        !sidebar.contains(e.target) &&
        !menuBtn.contains(e.target)
    ){
        sidebar.classList.remove("active");
    }
});

// Close sidebar after selecting menu item
document.querySelectorAll(".menu a").forEach(link=>{
    link.addEventListener("click",()=>{
        sidebar.classList.remove("active");
    });
});

// Render All Data
function renderAll(){
updateDashboard();
renderUsers();
renderRevenue();
renderProjects();
renderTasks();
}
renderAll();