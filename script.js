/* =========================================
   TASKFLOW - COMPLETE JAVASCRIPT
========================================= */


/* =========================================
   GET HTML ELEMENTS
========================================= */

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

const taskCount = document.getElementById("taskCount");
const totalTaskCount = document.getElementById("totalTaskCount");
const completedTaskCount = document.getElementById("completedTaskCount");
const skippedTaskCount = document.getElementById("skippedTaskCount");

const progressPercent = document.getElementById("progressPercent");
const progressFill = document.getElementById("progressFill");
const progressMessage = document.getElementById("progressMessage");

const greeting = document.getElementById("greeting");
const currentDate = document.getElementById("currentDate");
const currentTime = document.getElementById("currentTime");

const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

const filterButtons = document.querySelectorAll(".filter-btn");
const navItems = document.querySelectorAll(".nav-item");

const moreModal = document.getElementById("moreModal");
const closeModal = document.getElementById("closeModal");
const modalEditBtn = document.getElementById("modalEditBtn");
const modalSkipBtn = document.getElementById("modalSkipBtn");
const modalDeleteBtn = document.getElementById("modalDeleteBtn");

const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");


/* =========================================
   APPLICATION STATE
========================================= */

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

let selectedTaskId = null;


/* =========================================
   SAVE TASKS
========================================= */

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


/* =========================================
   ADD TASK
========================================= */

function addTask() {

    const taskText = taskInput.value.trim();


    if (taskText === "") {
        alert("Please enter a task!");
        taskInput.focus();
        return;
    }


    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false,
        skipped: false,
        createdAt: new Date().toISOString()
    };


    tasks.unshift(newTask);


    saveTasks();


    taskInput.value = "";


    renderTasks();


    taskInput.focus();
}


/* =========================================
   RENDER TASKS
========================================= */

function renderTasks() {

    taskList.innerHTML = "";


    let filteredTasks = tasks;


    if (currentFilter === "active") {

        filteredTasks = tasks.filter(function (task) {
            return !task.completed && !task.skipped;
        });

    } else if (currentFilter === "completed") {

        filteredTasks = tasks.filter(function (task) {
            return task.completed;
        });

    } else if (currentFilter === "skipped") {

        filteredTasks = tasks.filter(function (task) {
            return task.skipped;
        });

    }


    if (filteredTasks.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";

    }


    filteredTasks.forEach(function (task) {

        const taskItem = document.createElement("li");


        taskItem.className = "task-item";


        taskItem.dataset.id = task.id;


        if (task.completed) {
            taskItem.classList.add("completed");
        }


        if (task.skipped) {
            taskItem.classList.add("skipped");
        }


        taskItem.innerHTML = `

            <div class="task-content">

                <input
                    type="checkbox"
                    class="task-checkbox"
                    ${task.completed ? "checked" : ""}
                    ${task.skipped ? "disabled" : ""}
                >

                <span class="task-text"></span>

            </div>


            <div class="task-actions">

                <button
                    class="skip-btn"
                    type="button"
                >
                    ⏭ Skip
                </button>


                <button
                    class="more-btn"
                    type="button"
                    aria-label="More options"
                    title="More options"
                >
                    ⋮
                </button>

            </div>

        `;


        const taskTextElement =
            taskItem.querySelector(".task-text");


        taskTextElement.textContent = task.text;


        taskList.appendChild(taskItem);

    });


    updateStatistics();
}


/* =========================================
   COMPLETE / UNCOMPLETE TASK
========================================= */

function toggleTask(taskId) {

    tasks = tasks.map(function (task) {

        if (task.id === taskId) {

            task.completed = !task.completed;


            if (task.completed) {
                task.skipped = false;
            }

        }

        return task;

    });


    saveTasks();


    renderTasks();
}


/* =========================================
   SKIP TASK
========================================= */

function skipTask(taskId) {

    tasks = tasks.map(function (task) {

        if (task.id === taskId) {

            task.skipped = !task.skipped;


            if (task.skipped) {
                task.completed = false;
            }

        }

        return task;

    });


    saveTasks();


    renderTasks();
}


/* =========================================
   EDIT TASK
========================================= */

function editTask(taskId) {

    const task = tasks.find(function (task) {
        return task.id === taskId;
    });


    if (!task) return;


    const newText = prompt(
        "Edit your task:",
        task.text
    );


    if (newText === null) return;


    if (newText.trim() === "") {

        alert("Task cannot be empty!");

        return;
    }


    task.text = newText.trim();


    saveTasks();


    renderTasks();
}


/* =========================================
   DELETE TASK
========================================= */

function deleteTask(taskId) {

    const confirmation = confirm(
        "Are you sure you want to delete this task?"
    );


    if (!confirmation) return;


    tasks = tasks.filter(function (task) {
        return task.id !== taskId;
    });


    saveTasks();


    renderTasks();
}


/* =========================================
   UPDATE STATISTICS
========================================= */

function updateStatistics() {

    const total = tasks.length;


    const completed = tasks.filter(function (task) {
        return task.completed;
    }).length;


    const skipped = tasks.filter(function (task) {
        return task.skipped;
    }).length;


    const active = tasks.filter(function (task) {
        return !task.completed && !task.skipped;
    }).length;


    totalTaskCount.textContent = total;

    taskCount.textContent = active;

    completedTaskCount.textContent = completed;

    skippedTaskCount.textContent = skipped;


    let percentage = 0;


    if (total > 0) {

        percentage = Math.round(
            (completed / total) * 100
        );

    }


    progressPercent.textContent = percentage;

    progressFill.style.width = percentage + "%";


    if (total === 0) {

        progressMessage.textContent =
            "Add your first task to begin!";

    } else if (percentage === 100) {

        progressMessage.textContent =
            "Amazing! You completed all your tasks! 🎉";

    } else {

        progressMessage.textContent =
            completed +
            " of " +
            total +
            " tasks completed.";
    }

}


/* =========================================
   FILTER TASKS
========================================= */

function setFilter(filter) {

    currentFilter = filter;


    filterButtons.forEach(function (button) {

        button.classList.remove("active");


        if (button.dataset.filter === filter) {
            button.classList.add("active");
        }

    });


    navItems.forEach(function (item) {

        item.classList.remove("active");


        if (
            item.dataset.filter === filter &&
            item.textContent.trim() !== "Today"
        ) {
            item.classList.add("active");
        }

    });


    renderTasks();
}


/* =========================================
   ADD BUTTON EVENT
========================================= */

addTaskBtn.addEventListener(
    "click",
    addTask
);


/* =========================================
   ENTER KEY EVENT
========================================= */

taskInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


/* =========================================
   FILTER BUTTON EVENTS
========================================= */

filterButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            setFilter(
                button.dataset.filter
            );

        }
    );

});


/* =========================================
   SIDEBAR NAVIGATION EVENTS
========================================= */

navItems.forEach(function (item) {

    item.addEventListener(
        "click",
        function () {

            setFilter(
                item.dataset.filter
            );


            if (window.innerWidth <= 768) {

                sidebar.classList.remove("show");

            }

        }
    );

});


/* =========================================
   TASK EVENT DELEGATION
========================================= */

taskList.addEventListener(
    "click",
    function (event) {

        const taskItem =
            event.target.closest(".task-item");


        if (!taskItem) return;


        const taskId =
            Number(taskItem.dataset.id);


        /* Skip Button */

        if (
            event.target.closest(".skip-btn")
        ) {

            skipTask(taskId);

            return;

        }


        /* More Button */

        if (
            event.target.closest(".more-btn")
        ) {

            selectedTaskId = taskId;


            moreModal.classList.add("show");


            return;

        }

    }
);


/* =========================================
   CHECKBOX EVENT
========================================= */

taskList.addEventListener(
    "change",
    function (event) {

        if (
            event.target.classList.contains(
                "task-checkbox"
            )
        ) {

            const taskItem =
                event.target.closest(".task-item");


            const taskId =
                Number(taskItem.dataset.id);


            toggleTask(taskId);

        }

    }
);


/* =========================================
   MORE OPTIONS MODAL
========================================= */

closeModal.addEventListener(
    "click",
    function () {

        moreModal.classList.remove("show");

    }
);


/* EDIT FROM MODAL */

modalEditBtn.addEventListener(
    "click",
    function () {

        if (selectedTaskId !== null) {

            editTask(selectedTaskId);

        }


        moreModal.classList.remove("show");

    }
);


/* SKIP FROM MODAL */

modalSkipBtn.addEventListener(
    "click",
    function () {

        if (selectedTaskId !== null) {

            skipTask(selectedTaskId);

        }


        moreModal.classList.remove("show");

    }
);


/* DELETE FROM MODAL */

modalDeleteBtn.addEventListener(
    "click",
    function () {

        if (selectedTaskId !== null) {

            deleteTask(selectedTaskId);

        }


        moreModal.classList.remove("show");

    }
);


/* CLOSE MODAL WHEN CLICKING OUTSIDE */

moreModal.addEventListener(
    "click",
    function (event) {

        if (event.target === moreModal) {

            moreModal.classList.remove("show");

        }

    }
);


/* =========================================
   THEME FUNCTIONALITY
========================================= */

function loadTheme() {

    const savedTheme =
        localStorage.getItem("theme");


    if (savedTheme === "dark") {

        document.body.classList.add(
            "dark-theme"
        );


        themeIcon.textContent = "☀️";

    } else {

        document.body.classList.remove(
            "dark-theme"
        );


        themeIcon.textContent = "🌙";

    }

}


themeToggle.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark-theme"
        );


        if (
            document.body.classList.contains(
                "dark-theme"
            )
        ) {

            localStorage.setItem(
                "theme",
                "dark"
            );


            themeIcon.textContent = "☀️";

        } else {

            localStorage.setItem(
                "theme",
                "light"
            );


            themeIcon.textContent = "🌙";

        }

    }
);


/* =========================================
   DATE, DAY AND LIVE TIME
========================================= */

function updateDateTime() {

    const now = new Date();


    const dateOptions = {

        weekday: "long",

        day: "numeric",

        month: "long",

        year: "numeric"

    };


    currentDate.textContent =
        now.toLocaleDateString(
            "en-US",
            dateOptions
        );


    currentTime.textContent =
        now.toLocaleTimeString(
            "en-US",
            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit"
            }
        );


    const hour = now.getHours();


    if (hour < 12) {

        greeting.textContent =
            "Good Morning 👋";

    } else if (hour < 17) {

        greeting.textContent =
            "Good Afternoon ☀️";

    } else {

        greeting.textContent =
            "Good Evening 🌙";

    }

}


/* =========================================
   MOBILE SIDEBAR
========================================= */

menuToggle.addEventListener(
    "click",
    function () {

        sidebar.classList.toggle("show");

    }
);


/* =========================================
   START APPLICATION
========================================= */

loadTheme();

updateDateTime();

setInterval(
    updateDateTime,
    1000
);

renderTasks();