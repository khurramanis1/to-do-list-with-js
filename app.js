let newTask = document.getElementById("newTask");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.querySelector("#taskList");

addTaskBtn.onclick = () => {
    if(newTask.value.trim() !== ""){
        taskList.style.display = "flex"
        let li = document.createElement("li");
        let dltBtn = document.createElement("button");
        let listItem = document.createElement("div");
        listItem.id = "listItem";
        taskList.appendChild(listItem);
        dltBtn.innerText = "Delete";
        dltBtn.id = "dltBtn"
        li.innerText = newTask.value;
        listItem.appendChild(li);
        listItem.appendChild(dltBtn);
        dltBtn.addEventListener("click", () => listItem.remove());
        newTask.value = "";
        //  Edit button
        let editBtn = document.createElement("button");
        editBtn.className = "editBtn";
        editBtn.textContent = "Edit";
        let editSpan = document.createElement("span");
        editSpan.appendChild(editBtn);
        listItem.appendChild(editSpan);
        editBtn.addEventListener("click", function (){
        let editPrompt = prompt("Edit the task:", li.innerText);   
        li.innerText = editPrompt; 
        }) 

    }
    else {
        alert("Please enter a task!");
    }
}

let dltAllBtn = document.getElementById("deleteAllBtn");
dltAllBtn.onclick = () => {
    taskList.innerHTML = "";
}