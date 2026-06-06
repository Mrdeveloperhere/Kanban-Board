const todo = document.getElementById('todo');
const inProgress = document.getElementById('progress');
const done = document.getElementById('done');


const modal = document.getElementById('modal');

const addTaskBtn = document.getElementById('add-task-btn');
const addTask = document.getElementById('add-card');
const modalCloseBtn = document.getElementById('modal-bg');

let taskData ={}


const tasks = document.querySelectorAll('.task');

let draggedTask = null;

function updateColumnCount(column) {
    const count = column.querySelectorAll('.task').length;
    const countElement = column.querySelector('.heading .right');

    if (countElement) {
        countElement.textContent = `Count: ${count}`;
    }
}

tasks.forEach(task =>{
    task.addEventListener("dragstart",(e)=>{   
            draggedTask = task;
            
    })
})

function  alAllowDropAndDragover (column){
    //for allowing the drop and dragover event on the column
    column.addEventListener("dragenter",(e)=>{
        e.preventDefault();
       
        column.classList.add("hover-over");
         
    })
    //for removing the hover effect when we leave the column 
    column.addEventListener("dragleave",(e)=>{
        e.preventDefault();
       
        column.classList.remove("hover-over");
       
    })

    // for allowing the drop and dragover event on the column AND we upload act on that     

  column.addEventListener("dragover",(e)=>{
    e.preventDefault();

  })

    // for handling the drop event and appending the task to the column
    column.addEventListener('drop' ,(e)=>{
        e.preventDefault();
      
        const task = draggedTask
        column.appendChild(task);
        column.classList.remove("hover-over");


// for updating the count of the tasks in each column after the drop event
        updateColumnCount(todo);
        updateColumnCount(inProgress);
        updateColumnCount(done);
    })
}
alAllowDropAndDragover(todo);
alAllowDropAndDragover(inProgress);
alAllowDropAndDragover(done);






// now  show the modal when we click on the add task button
addTask.addEventListener("click",()=>{
    modal.classList.toggle("active");
})


// now hide the modal when we click on the close button
modalCloseBtn.addEventListener("click",()=>{
    modal.classList.remove("active");
})




//creating a new task and appending it to the todo column
//adding tasking to columns
 addTaskBtn.addEventListener("click",()=>{
    const taskTitle = document.getElementById("task-title").value;
    const taskDescription = document.getElementById("task-description").value;

    const newTask = document.createElement("div");
    newTask.classList.add("task");
    newTask.setAttribute("draggable","true");
    newTask.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDescription}</p>
        <div class="task-buttons">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn
">Delete</button>
        </div> 
    `;
 todo.appendChild(newTask);



  // now we need to add the drag event listener to the new task
 newTask.addEventListener("dragstart",(e)=>{
       draggedTask = newTask;
 }  
    )
 modal.classList.remove("active");

 //counting the number of tasks in each column and updating the count
    updateColumnCount(todo);


             taskData[todo.id] = Array.from(todo.querySelectorAll(".task")).map(t =>{
                return {
                    title: t.querySelector("h2").textContent,
                    description: t.querySelector("p").textContent
                }
                
            })

            localStorage.setItem("taskData",JSON.stringify(taskData));
             
  })
        

