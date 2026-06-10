const todo = document.getElementById('todo');
const todo = document.getElementById('todo');
const inProgress = document.getElementById('progress');
const done = document.getElementById('done');

const modal = document.getElementById('modal');
const modalD = document.getElementById('modalD');
const modalC = document.getElementById('modalC');

const  ColummsAddBtn = document.getElementById('add-column');

const addTaskBtn = document.getElementById('add-task-btn');
const addTask = document.getElementById('add-card');
const modalCloseBtn = document.getElementById('modal-bg');
const modalDCloseBtn = document.getElementById('modalD-bg');
const modalCCloseBtn = document.getElementById('modalC-bg');
let taskData ={}


const tasks = document.querySelectorAll('.task');

let draggedTask = null;
let currentEditingTask = null;
let currentColumnForAddTask = null;


// Function to create a new column element with the given title and optional ID
function createColumnElement(columnTitle, columnId = `column-${Date.now()}`) {
    const column = document.createElement('div');
    column.classList.add('task-column');
    column.id = columnId;
    column.innerHTML = `
        <div class="heading">
                        <div class="left">${columnTitle}</div>
                        <div class="right">Count: 0</div>
                        <div class="option">
                            <button class="option-toggle">option</button>
                            <div class="column-popup modal">
                                <div class="bg popup-bg"></div>
                                <div class="center">
                                    <button class="popup-edit-column btn">Edit Column</button>
                                    <button class="popup-delete-column btn">Delete Column</button>
                                </div>
                            </div>
                        </div>
        </div>
    `;

    alAllowDropAndDragover(column);
    updateColumnCount(column);

    return column;
}
// Function to get all column elements

function getColumns() {
    return Array.from(document.querySelectorAll('.task-column'));
}



// Function to update the task count displayed in the column header
function updateColumnCount(column) {
    const count = column.querySelectorAll('.task').length;
    const countElement = column.querySelector('.heading .right');

    if (countElement) {
        countElement.textContent = `Count: ${count}`;
    }
}


// Function to create a new task element with the given title and description
function createTaskElement(taskTitle, taskDescription) {
    const task = document.createElement('div');
    task.classList.add('task');
    task.setAttribute('draggable', 'true');
    task.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDescription}</p>
        <div class="task-buttons">
            <button class="edit-btn">Edit</button>
            <button class="delete-btn">Delete</button>
        </div>
    `;

    task.addEventListener('dragstart', () => {
        draggedTask = task;
    });

    const editBtn = task.querySelector('.edit-btn');
    const deleteBtn = task.querySelector('.delete-btn');

    // Open edit modal and remember which task is being edited
    editBtn.addEventListener('click', () => {
        currentEditingTask = task;
        document.getElementById('D-task-title').value = task.querySelector('h2').textContent;
        document.getElementById('D-task-description').value = task.querySelector('p').textContent;
        modalD.classList.add('active');
    });

    deleteBtn.addEventListener('click', () => {
        task.remove();
        getColumns().forEach(updateColumnCount);
        saveTasks();
    });

    return task;
}



// Save the current state of tasks and columns to localStorage
function saveTasks() {
    const data = {
        columns: getColumns().map(col => ({
            id: col.id,
            title: col.querySelector('.heading .left')?.textContent || '',
            tasks: Array.from(col.querySelectorAll('.task')).map(t => ({
                title: t.querySelector('h2').textContent,
                description: t.querySelector('p').textContent
            }))
        }))
    };

    localStorage.setItem('taskData', JSON.stringify(data));
}



// Load tasks from localStorage and populate the board
function loadTasks() {
    const storedData = localStorage.getItem('taskData');
    const columns = getColumns();

    if (!storedData) {
        columns.forEach(updateColumnCount);
        return;
    }

    const data = JSON.parse(storedData);

    if (Array.isArray(data.columns)) {
        data.columns.forEach(columnData => {
            let column = document.getElementById(columnData.id);

            if (!column) {
                column = createColumnElement(columnData.title, columnData.id);
                document.querySelector('.board').appendChild(column);
            } else {
                const titleElement = column.querySelector('.heading .left');
                if (titleElement) {
                    titleElement.textContent = columnData.title;
                }
            }

            column.querySelectorAll('.task').forEach(task => task.remove());

            (columnData.tasks || []).forEach(taskInfo => {
                column.appendChild(createTaskElement(taskInfo.title, taskInfo.description));
            });

            updateColumnCount(column);
        });

        return;
    }

    columns.forEach(col => {
        col.querySelectorAll('.task').forEach(task => task.remove());

        (data[col.id] || []).forEach(taskInfo => {
            col.appendChild(createTaskElement(taskInfo.title, taskInfo.description));
        });

        updateColumnCount(col);
    });
}


loadTasks();


//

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
    getColumns().forEach(updateColumnCount);
    saveTasks();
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
     const newTask = createTaskElement(taskTitle, taskDescription);
     const targetCol = currentColumnForAddTask || todo;
     targetCol.appendChild(newTask);
     modal.classList.remove("active");

     //counting the number of tasks in each column and updating the count
     updateColumnCount(targetCol);
     getColumns().forEach(col => { if (col !== targetCol) updateColumnCount(col); });
     saveTasks();
     currentColumnForAddTask = null;
             
  })
        


  // ADD COLUMN  
    ColummsAddBtn.addEventListener("click",()=>{
    modalC.classList.toggle("active");
    })

    modalCCloseBtn.addEventListener("click",()=>{
        modalC.classList.remove("active");
    })

    document.getElementById('add-column-btn').addEventListener('click', () => {
        const columnTitle = document.getElementById('column-title').value.trim();

        if (columnTitle === '') {
            return;
        }
      
        const newColumn = createColumnElement(columnTitle);
       
       
        document.querySelector('.board').appendChild(newColumn);
       
        document.getElementById('column-title').value = '';
        modalC.classList.remove('active');
        
        saveTasks();
    });

// Edit task modal: save and close handlers (single handler)
const editTaskBtn = document.getElementById('edit-task-btn');
if (editTaskBtn) {
    editTaskBtn.addEventListener('click', () => {
        if (!currentEditingTask) return;
        currentEditingTask.querySelector('h2').textContent = document.getElementById('D-task-title').value;
        currentEditingTask.querySelector('p').textContent = document.getElementById('D-task-description').value;
        modalD.classList.remove('active');
        currentEditingTask = null;
        getColumns().forEach(updateColumnCount);
        saveTasks();
    });
}

if (modalDCloseBtn) {
    modalDCloseBtn.addEventListener('click', () => {
        modalD.classList.remove('active');
        currentEditingTask = null;
    });
}

// Column interactions via event delegation (edit/delete and option popup)
const board = document.querySelector('.board');
if (board) {
    board.addEventListener('click', (e) => {
        // Option popup toggle
        const optionToggle = e.target.closest('.option-toggle');
        if (optionToggle) {
            const optionContainer = optionToggle.closest('.option');
           // optionsContainer.classList.add("button")
            const popup = optionContainer.querySelector('.column-popup');

            if (popup) popup.classList.toggle('active');
            return;
        }

        // Popup: edit name  column
        const popupAdd = e.target.closest('.popup-edit-column');
        if (popupAdd) {
            const col =  prompt('Enter new column name:', e.target.closest('.task-column').querySelector('.heading .left').textContent);
             if (col) {
                e.target.closest('.task-column').querySelector('.heading .left').textContent = col;
                saveTasks();
             }
            
            // close popup
            const popup = e.target.closest('.column-popup');
            if (popup) popup.classList.remove('active');
            return;
        }

        // Popup: Delete Column
        const popupDelete = e.target.closest('.popup-delete-column');
        if (popupDelete) {
            const col = e.target.closest('.task-column');
            if (!col) return;
            if (confirm('Delete this column and its tasks?')) {
                col.remove();
                saveTasks();
            }
            return;
        }
    });
}



