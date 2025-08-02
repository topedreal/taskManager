// ///function declaration
// // function greeting() {
// //     console.log('Good morning class')
// // }

// ///function expression

// const greet = function() {
//     console.log('Good afternoon, Allen')
// }

// function greeting(name) {
//     console.log(Good morning everyone, my name is ${name})
// }

// // const calcAge = (name, yearOfBirth) => {
// //     console.log(Good morning everyone, my name is ${name} and i am ${2025 - yearOfBirth} years old)
// // }

// // calcAge('Allen', 1998)
// // calcAge('comfort', 2002)
// // calcAge('Akin', 2000)
// // calcAge('Godfrey', 2001)

// // const calcAge = function (birthYear) {
// //     return 2025 - birthYear
// // }

// // const yearsUntilRetirement = function(birthYear, firstName)   {
// //     const age = calcAge(birthYear)
// //     const retirement = 65 - age

// //     if(retirement > 0) {
// //         console.log(${firstName} retires in ${retirement})
// //     } else {
// //         console.log(${firstName} has already retired)
// //     }
// // }

// // console.log(yearsUntilRetirement(1998, 'Allen'))

// /////Array
// const friend1 = 'James'
// const friend2 = 'Margret'
// const friend3 = 'comfort'

// console.log(friend1, friend2, friend3)

// // console.log(friends[2])

// ////Basic Array methods
// const friends = ['James', 'Margret', 'Comfort', 'Hammed']
//  friends.push('Daniel') ///Add to the end
// // const newFriends = friends.unshift('Daniel') /// Add to the beginning

//// DOM ELEMENTS SELECTION
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const totalTaskElement = document.getElementById("total-tasks");
const completedTask = document.getElementById("completed-tasks");
const pendingTask = document.getElementById("pending-tasks");
const filterButtons = document.querySelectorAll(".filter-btn");

//// TASK DATA STORAGE
let tasks = [];
let taskIdCounter = 1;
let currentFilter = "all";

//// ADD TASK FUNCTION
const addTask = () => {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const task = {
    id: taskIdCounter++,
    text: taskText,
    completed: false,
    createdAt: new Date(),
  };

  tasks.push(task); //  push the task object so it updates
  taskInput.value = "";
  addBtn.disabled = true;

  renderTasks();
};

//// TOGGLE TASK STATUS
const toggleTask = (taskId) => {
  const task = tasks.find((task) => task.id === taskId);
  if (task) {
    task.completed = !task.completed; //changed from !taskCompleted
    renderTasks();
  }
};

//// DELETE TASK
const deleteTask = (taskId) => {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter((task) => task.id !== taskId); // correct filter condition
    renderTasks();
    updateTaskSummary(); // update the summary when new tasks are deleted
  }
};

const editTask = (taskId) => {
  const task = tasks.find((t) => t.id === taskId);
  if (!task) return;

  const newText = prompt("Edit your task:", task.text);

  if (newText !== null) {
    const trimmed = newText.trim();
    if (trimmed === "") {
      alert("Task cannot be empty.");
      return;
    }
    task.text = trimmed;
    renderTasks();
  }
};

//// RENDER TASK LIST
const renderTasks = () => {
  taskList.innerHTML = "";

  let filteredTasks = tasks;

  if (currentFilter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter((task) => !task.completed);
  }

  if (filteredTasks.length === 0) {
    emptyState.style.display = "block";
    return;
  } else {
    emptyState.style.display = "none";
  }

  filteredTasks.forEach((task) => {
    const taskElement = createTaskElement(task);
    taskList.appendChild(taskElement);
  });

  updateTaskSummary();
};

//// CREATE SINGLE TASK ELEMENT
const createTaskElement = (task) => {
  const li = document.createElement("li");
  li.className = `task-item ${task.completed ? "completed" : ""}`;
  li.setAttribute("data-id", task.id);

  li.innerHTML = `
    <div class="task-content">
      <input 
        type="checkbox" 
        class="task-checkbox" 
        ${task.completed ? "checked" : ""}
        onchange="toggleTask(${task.id})"
      >
      <span class="task-text ${task.completed ? "completed" : ""}">
        ${task.text}
      </span>
      <button class="btn delete-btn" onclick="deleteTask(${task.id})">
        Delete
      </button>
    </div>
  `;

  li.innerHTML = `
  <div class="task-content">
    <input type="checkbox" class="task-checkbox" ${
      task.completed ? "checked" : ""
    } onchange="toggleTask(${task.id})">
    
    <span class="task-text ${task.completed ? "completed" : ""}">${
    task.text
  }</span>
    
    <button class="btn edit-btn" onclick="editTask(${task.id})">Edit</button>
    <button class="btn delete-btn" onclick="deleteTask(${
      task.id
    })">Delete</button>
  </div>
`;

  return li;
};

//// UPDATE TASK COUNTS
const updateTaskSummary = () => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;
  const pending = total - completed;

  totalTaskElement.textContent = total;
  completedTask.textContent = completed;
  pendingTask.textContent = pending;
};

//// INITIALIZATION
const init = () => {
  addBtn.disabled = true;
  renderTasks();
};

//// EVENT LISTENERS
addBtn.addEventListener("click", addTask); //Was highlighted and also removed the () that was in it
taskInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});

taskInput.addEventListener("input", function () {
  const isEmpty = this.value.trim() === "";
  addBtn.disabled = isEmpty;
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", function () {
    filterButtons.forEach((b) => b.classList.remove("active"));
    this.classList.add("active");
    currentFilter = this.dataset.filter;
    renderTasks();
  });
});

// ✅ Run the initializer
init();
