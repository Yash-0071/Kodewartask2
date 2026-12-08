function loginto(){
    document.getElementById("loginPopup").style.display="flex";
}
function closeLogin(){
    document.getElementById("loginPopup").style.display="none";
}
const tasks=[];
function addTask(){
    let task=document.getElementById("task").value.trim();
    if(task!==""){
        tasks.push(task);
        document.getElementById("task").value="";
        console.log(tasks);
        displayTasks();
    } 
}

function displayTasks(){
    let tasklist=document.getElementById("taskList");
    tasklist.innerHTML="";
    for(let i=0;i<tasks.length;i++){
       let li=document.createElement("li");
       const dbtn=document.createElement("button");
       const ebtn=document.createElement("button");

       li.textContent=tasks[i];
       dbtn.textContent="Delete";
       ebtn.textContent="Edit";

       dbtn.addEventListener("click", function(){
        tasks.splice(i,1);
        displayTasks();
       })

       ebtn.addEventListener("click",function(){

        let newTask=prompt("Enter the new task:");
        if(newTask!==null &&newTask.trim()!==""){
            tasks[i]=newTask.trim();
            displayTasks();
        }

       })
       tasklist.appendChild(li);
       li.appendChild(dbtn);
       li.appendChild(ebtn);
    }
}

document.getElementById("task").addEventListener("keydown",function(event){
    if(event.key==="Enter"){
        addTask();
    }
});


document.getElementById("opinionbox").addEventListener("keydown",function(event){
    if(event.key==="Enter"){
        addTask();
        document.getElementById("myTasks").scrollIntoView({
            behavior:"smooth"
        });
    }
});