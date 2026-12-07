const todo = document.querySelector("#todo");
const progress = document.querySelector("#in-progress");
const done = document.querySelector("#done");
const columns = [todo, progress, done];
let taskData = {};
const tasks = document.querySelectorAll(".task");
let draggedTask = null;

const savedTheme = localStorage.getItem("theme");
const systemPrefersDark = window.matchMedia(
  "(prefers-color-scheme: dark)"
).matches;

document.documentElement.dataset.theme =
  savedTheme || (systemPrefersDark ? "dark" : "light");

function updateTaskCount() {
    columns.forEach((column) => {
        const tasksInColumn = column.querySelectorAll(".task");
        const count = column.querySelector(".right");
        
        taskData[column.id] = Array.from(tasksInColumn).map((task) => {
            return {
                title: task.querySelector("h2").textContent,
                description: task.querySelector("p").textContent
            };
        });

        localStorage.setItem("taskData", JSON.stringify(taskData));
        count.textContent = tasksInColumn.length;
    });
}

function addTask(title, tDescription, column) {
    const div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable", "true");
    div.innerHTML = `<h2>${title}</h2>
                    <p>${tDescription}</p>
                    <button class="delete-button">Delete</button>`;

    column.appendChild(div);
    div.addEventListener("drag", (e) => {
        draggedTask = div;
    });
    const deleteButton = div.querySelector(".delete-button");
    deleteButton.addEventListener("click", () => {
        div.remove();
        updateTaskCount();
    });

    return div;
}




if (localStorage.getItem("taskData")) {
  const data = JSON.parse(localStorage.getItem("taskData"));
  
  for (const columnId in data) {
        const column = document.querySelector(`#${columnId}`);
        data[columnId].forEach((task) => {
            addTask(task.title, task.description, column);
        });
        updateTaskCount();

    }
}

tasks.forEach((task) => {
  task.addEventListener("drag", (e) => {
    // console.log("dragging");
    draggedTask = task;

  });

});

function addDragAndDropListeners(task) {

  task.addEventListener("dragenter", (e) => {
    e.preventDefault();
    task.classList.add("hover-over");
  });

  task.addEventListener("dragleave", (e) => {
    e.preventDefault();
    task.classList.remove("hover-over");
  });

  task.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  task.addEventListener("drop", (e) => {
    e.preventDefault();
    task.appendChild(draggedTask);
    task.classList.remove("hover-over");

    updateTaskCount();

  });
}

addDragAndDropListeners(todo);
addDragAndDropListeners(progress);
addDragAndDropListeners(done);


const toggelButton = document.querySelector("#toggle-modal");
const modalBg = document.querySelector(".bg");
const modal = document.querySelector(".modal");
const modalTastButton = document.querySelector("#add-new-task");

toggelButton.addEventListener("click", () => {
    modal.classList.toggle("active");
})

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
})

modalTastButton.addEventListener("click", () => {
    const taskTitle = document.querySelector("#task-input").value;
    const taskDescription = document.querySelector("#task-description").value;

    addTask(taskTitle, taskDescription, todo);
    updateTaskCount();


    // const deleteButton = div.querySelector(".delete-button");
    // deleteButton.addEventListener("click", () => {
    //     div.remove();
    // });

    modal.classList.remove("active");
})

const themeToggle = document.querySelector("#theme-toggle");

function updateThemeButton() {
  const isDark = document.documentElement.dataset.theme === "dark";

  themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

updateThemeButton();

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem("theme", nextTheme);
  updateThemeButton();
});