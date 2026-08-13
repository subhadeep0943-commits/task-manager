// DOM Elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');

// Add Task Event
addBtn.addEventListener('click', addTask);

function addTask() {
    const taskValue = taskInput.value.trim();
    
    // Prevent empty tasks
    if (taskValue === '') {
        alert('Please enter a task.');
        return;
    }

    // Create list item
    const li = document.createElement('li');

    // Create span for task text
    const span = document.createElement('span');
    span.classList.add('task-text');
    span.innerText = taskValue;
    li.appendChild(span);

    // Create container for buttons
    const actionDiv = document.createElement('div');
    actionDiv.classList.add('action-btns');

    // Create Complete button
    const completeBtn = document.createElement('button');
    completeBtn.classList.add('btn', 'complete-btn');
    completeBtn.innerText = 'Done';
    completeBtn.addEventListener('click', () => {
        li.classList.toggle('completed');
    });
    actionDiv.appendChild(completeBtn);

    // Create Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('btn', 'delete-btn');
    deleteBtn.innerText = 'Del';
    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(li);
    });
    actionDiv.appendChild(deleteBtn);

    // Append buttons to list item, then list item to UL
    li.appendChild(actionDiv);
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = '';
}