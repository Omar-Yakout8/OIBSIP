// 1. DOM Elements

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");

const pendingTasksList = document.getElementById("pendingTasks");
const completedTasksList = document.getElementById("completedTasks");

const pendingCount = document.getElementById("pendingCount");
const completedCount = document.getElementById("completedCount");

const pendingEmpty = document.getElementById("pendingEmpty");
const completedEmpty = document.getElementById("completedEmpty");


// 2. Task Data

let tasks = [];


// 3. Add Task 


taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    // Prevent empty tasks
    if (taskText === "") {
        return;
    }

    // Create a new task object
    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toLocaleString(),
        completedAt: null
    };

    // Add task to the array
    tasks.push(newTask);

    // Display the updated task list
    renderTasks();

    // Clear the input
    taskInput.value = "";
});


// 4. Render Tasks

function renderTasks() {
    // Clear both lists before rendering
    pendingTasksList.innerHTML = "";
    completedTasksList.innerHTML = "";

    // Separate tasks based on completion status
    const pending = tasks.filter(task => !task.completed);
    const completed = tasks.filter(task => task.completed);

    // Update task counts
    pendingCount.textContent = `${pending.length} tasks`;
    completedCount.textContent = `${completed.length} tasks`;

    // Show or hide empty states
    pendingEmpty.style.display = pending.length === 0 ? "block" : "none";
    completedEmpty.style.display = completed.length === 0 ? "block" : "none";

    // Render pending tasks
    pending.forEach(task => {
        const taskItem = document.createElement("li");
        taskItem.className = "task-item";

        // Task Information
        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const taskDate = document.createElement("small");
        taskDate.className = "task-date";
        taskDate.textContent = `Added: ${task.createdAt}`;

        taskInfo.appendChild(taskText);
        taskInfo.appendChild(taskDate);

        // Task Actions
        const taskActions = document.createElement("div");
        taskActions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editTask(task.id));

        const completeButton = document.createElement("button");
        completeButton.className = "complete-btn";
        completeButton.textContent = "Complete";
        completeButton.addEventListener("click", () => toggleTaskCompletion(task.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        taskActions.appendChild(editButton);
        taskActions.appendChild(completeButton);
        taskActions.appendChild(deleteButton);

        taskItem.appendChild(taskInfo);
        taskItem.appendChild(taskActions);

        pendingTasksList.appendChild(taskItem);
    });

    // Render completed tasks
    completed.forEach(task => {
        const taskItem = document.createElement("li");
        taskItem.className = "task-item completed-task";

        // Task Information
        const taskInfo = document.createElement("div");
        taskInfo.className = "task-info";

        const taskText = document.createElement("span");
        taskText.className = "task-text";
        taskText.textContent = task.text;

        const taskDate = document.createElement("small");
        taskDate.className = "task-date";
        taskDate.textContent = `Added: ${task.createdAt}`;

        const completedDate = document.createElement("small");
        completedDate.className = "completed-date";
        completedDate.textContent = `Completed: ${task.completedAt}`;

        taskInfo.appendChild(taskText);
        taskInfo.appendChild(taskDate);
        taskInfo.appendChild(completedDate);

        // Task Actions
        const taskActions = document.createElement("div");
        taskActions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editTask(task.id));

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteTask(task.id));

        taskActions.appendChild(editButton);
        taskActions.appendChild(deleteButton);

        taskItem.appendChild(taskInfo);
        taskItem.appendChild(taskActions);

        completedTasksList.appendChild(taskItem);
    });


    // Save the latest task data
    saveTasks();
}

// 5. Toggle Task Completion

function toggleTaskCompletion(taskId) {
    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }

    task.completed = !task.completed;

    if (task.completed) {
        task.completedAt = new Date().toLocaleString();
    } else {
        task.completedAt = null;
    }
    renderTasks();
}

// 6. Edit Task

function editTask(taskId) {
    const task = tasks.find(task => task.id === taskId);

    if (!task) {
        return;
    }

    const newText = prompt("Edit your task:", task.text);

    if (newText === null) {
        return;
    }

    const updatedText = newText.trim();

    if (updatedText === "") {
        return;
    }

    task.text = updatedText;

    renderTasks();
}


// 7. Delete Task

function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);

    renderTasks();
}

// 8. Save Tasks to LocalStorage

function saveTasks() {
    localStorage.setItem("dailyTasks", JSON.stringify(tasks));
}

// 9. Load Tasks from LocalStorage

function loadTasks() {
    const savedTasks = localStorage.getItem("dailyTasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }
}


// 10. Initialize App

loadTasks();
renderTasks();
