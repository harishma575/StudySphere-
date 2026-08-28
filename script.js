// Get elements

const taskInput = document.getElementById("taskInput");

const dateInput = document.getElementById("dateInput");

const priorityInput = document.getElementById("priorityInput");

const addTaskBtn = document.getElementById("addTaskBtn");

const taskList = document.getElementById("taskList");

const searchInput = document.getElementById("searchInput");

const darkModeBtn = document.getElementById("darkModeBtn");

const taskCount = document.getElementById("taskCount");


// Count tasks

function updateTaskCount() {

    const tasks = document.querySelectorAll(".task-item");

    taskCount.textContent = tasks.length;

}


// Add new task

addTaskBtn.addEventListener("click", function () {

    const taskName = taskInput.value.trim();

    const taskDate = dateInput.value;

    const priority = priorityInput.value;


    if (taskName === "") {

        alert("Please enter a study task!");

        return;

    }


    // Priority badge

    let badgeClass = "";

    if (priority === "High") {

        badgeClass = "bg-danger";

    }

    else if (priority === "Medium") {

        badgeClass = "bg-warning text-dark";

    }

    else {

        badgeClass = "bg-success";

    }


    // Create task

    const task = document.createElement("div");

    task.classList.add("task-item");


    task.innerHTML = `

        <div>

            <h5>${taskName}</h5>

            <small>

                <i class="bi bi-calendar"></i>

                ${taskDate || "No date selected"}

            </small>

        </div>


        <div>

            <span class="badge ${badgeClass}">

                ${priority}

            </span>


            <button class="btn btn-danger btn-sm delete-btn">

                <i class="bi bi-trash"></i>

            </button>

        </div>

    `;


    taskList.appendChild(task);


    // Clear inputs

    taskInput.value = "";

    dateInput.value = "";

    priorityInput.value = "Low";


    updateTaskCount();

});


// Delete task

taskList.addEventListener("click", function (event) {

    if (
        event.target.closest(".delete-btn")
    ) {

        const task = event.target.closest(".task-item");

        task.remove();

        updateTaskCount();

    }

});


// Search task

searchInput.addEventListener("keyup", function () {

    const searchText =
        searchInput.value.toLowerCase();


    const tasks =
        document.querySelectorAll(".task-item");


    tasks.forEach(function (task) {

        const taskText =
            task.textContent.toLowerCase();


        if (
            taskText.includes(searchText)
        ) {

            task.style.display = "flex";

        }

        else {

            task.style.display = "none";

        }

    });

});


// Dark Mode

darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");


    const icon =
        darkModeBtn.querySelector("i");


    if (
        document.body.classList.contains("dark-mode")
    ) {

        icon.className = "bi bi-sun-fill";

    }

    else {

        icon.className = "bi bi-moon-fill";

    }

});


// Initial task count

updateTaskCount();