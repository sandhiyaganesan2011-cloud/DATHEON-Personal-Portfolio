// Task Manager - JavaScript ES6+

// 1. Get HTML elements
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTask");
const taskList = document.getElementById("taskList");
const searchInput = document.getElementById("searchInput");

// 2. Task array
let tasks = [];
let currentFilter = "all";

// 3. Load tasks from localStorage
function loadFromLocalStorage() {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
}

// 4. Save tasks to localStorage
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
// Update Productivity Summary

function updateSummary() {

    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const active = total - completed;

    const rate = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("totalTasks").textContent = total;

    document.getElementById("activeTasks").textContent = active;

    document.getElementById("completedTasks").textContent = completed;

    document.getElementById("completionRate").textContent = rate + "%";

    document.getElementById("progressText").textContent = rate + "%";

    document.getElementById("progressCircle").style.background =
    `conic-gradient(#A78BFA ${rate}%, #303D60 ${rate}% 100%)`;
}
// 5. Display tasks
function displayTasks() {
    updateSummary();
    
    taskList.innerHTML = "";

    const searchText = searchInput.value.toLowerCase();

    const filteredTasks = tasks.filter(task => {
        const matchesSearch = task.title.toLowerCase().includes(searchText);

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "active" && !task.completed) ||
            (currentFilter === "completed" && task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {
        const taskDiv = document.createElement("div");
        taskDiv.className = task.completed
            ? "task-item completed"
            : "task-item";
        let dueStatus = "";

if (task.dueDate && !task.completed) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const due = new Date(task.dueDate + "T00:00:00");

    if (due < today) {
        dueStatus = "Overdue";
    } else if (due.getTime() === today.getTime()) {
        dueStatus = "Due Today";
    } else {
        dueStatus = "Upcoming";
    }
}

        taskDiv.innerHTML = `
            <div>
                <strong>${task.title}</strong>
                <p>
    <span class="category-badge ${task.category.toLowerCase()}">
        ${task.category}
    </span>
    | Due: ${task.dueDate || "No date"}
</p>
${dueStatus ? `<span class="due-status ${dueStatus.toLowerCase().replace(" ", "-")}">${dueStatus}</span>` : ""}
                <span>${task.completed ? "Completed" : "Active"}</span>
            </div>
            <div class="task-actions">
                <button onclick="toggleTask(${task.id})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>
                <button onclick="editTask(${task.id})">Edit</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;

        taskList.appendChild(taskDiv);
    });
}

// 6. Add a new task
function addTask() {
    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        category: category.value,
        dueDate: dueDate.value,
        completed: false
    };

    tasks.push(newTask);

    saveToLocalStorage();
    displayTasks();

    taskInput.value = "";
    dueDate.value = "";
}

// 7. Complete or undo a task
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveToLocalStorage();
    displayTasks();
}

// 8. Edit a task
function editTask(id) {
    const task = tasks.find(task => task.id === id);

    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle !== null && newTitle.trim() !== "") {
        task.title = newTitle.trim();
        saveToLocalStorage();
        displayTasks();
    }
}

// 9. Delete a task
function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(task => task.id !== id);

        saveToLocalStorage();
        displayTasks();
    }
}

// 10. Add button event
addTaskBtn.addEventListener("click", addTask);

// 11. Search tasks
searchInput.addEventListener("input", displayTasks);

// 12. Filter tasks
document.querySelectorAll(".filters button").forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        displayTasks();
    });
});
// Welcome Greeting and Current Date

function updateWelcome() {

    const hour = new Date().getHours();

    let greeting;

    if (hour < 12) {
        greeting = "Good Morning!";
    } else if (hour < 17) {
        greeting = "Good Afternoon!";
    } else {
        greeting = "Good Evening!";
    }

    document.getElementById("greeting").textContent = greeting;

    const today = new Date();

    document.getElementById("currentDate").textContent =
        today.toLocaleDateString("en-IN", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric"
        });
}

updateWelcome();
// 13. Start application
loadFromLocalStorage();
displayTasks();