const pageLoader = document.querySelector('.pageLoader');
const aside = document.querySelector('aside');
const menuIcon = document.querySelector('.menuIcon');
const tasksArea = document.querySelector('.tasks');
const addItem = tasksArea.querySelector('#addItem');
const taskList = tasksArea.querySelector('#taskList')
const formBox = document.querySelector('.newItemForm');
const form = formBox.querySelector('.formBox');
const cancelForm = formBox.querySelector('.cancelForm');
const listBtn = aside.querySelectorAll('.btnList');
const pageTitle = document.querySelector('.pageTitle');
const pageItem = document.querySelector('.pageItem');
let taskBeingEdited = null;

// pageLoader 
const minimumTime = 1000;
const startTime = performance.now();
window.addEventListener('DOMContentLoaded', () => {
    const elapsedTime = performance.now() - startTime;

    const remainingTime = Math.max(0, minimumTime - elapsedTime);
    setTimeout(() => {
        pageLoader.classList.add('closePageLoader')
    }, remainingTime);
    
});

let currentCategory = 'All Tasks';
const renderCurrentCategory = () => {
    const filteredTasks = tasks.filter(task => {
        return currentCategory === 'All Tasks' || task.category === currentCategory;
    });

    const filterCompleted = filteredTasks.filter(task => {
        return task.completed === true;
    });

    const itemCount = filteredTasks.length

    pageItem.innerText = `${filterCompleted.length} of ${itemCount} Items`;

    taskList.innerHTML = '';
    renderTasks(filteredTasks);
    saveDataToLocalStorage();
};

// show form box
const formHeading = formBox.querySelector('.formHeading');
addItem.addEventListener('click', () => {
    formBox.classList.add('showFormBox');
    formHeading.innerText = 'Add Item here';
});

// close show form box
cancelForm.addEventListener('click', () => {
    formBox.classList.remove('showFormBox');
    taskBeingEdited = null;
});

// tasks araay to collect tasks data
const tasks = [];

//reder task to display
const renderTask = (task) => {
    const newTask = document.createElement('div');
    newTask.classList.add('taskSection');
    newTask.innerHTML = `<div class="textContent stack">
                            <h2 class="taskHeading ${task.completed ? 'taskCompleted' : ''}">${task.description}</h2>
                            <span class="taskTime taskDetails">
                                ${task.date} at ${task.time}
                            </span>
                            <span class="taskDetails ${task.important ? 'importantTask' : ''}">
                                ${task.category} ${task.important ? '!important' : ''}
                            </span>
                        </div>
                        <div class="taskAction">
                            <input ${task.completed ? 'checked' : ''} type="checkbox" class="checkBoxes ${task.important ? 'importantTask' : ''}">
                            <button class="threeDot settingBtn" aria-label="Task setting">
                               <i data-lucide="ellipsis-vertical"></i>
                            </button>
                            <div class="setting stack">
                                <button class="taskEdit settingBtn" aria-label="Edit task">Edit</button>
                                <button class="taskDlt settingBtn" aria-label="Delete task">Delete</button>
                            </div>
                        </div>
`;
    taskList.append(newTask);
    lucide.createIcons();

    const checkbox = newTask.querySelector('.checkBoxes');
    const threeDot = newTask.querySelector('.threeDot');
    const taskSetting = newTask.querySelector('.setting');
    const editTask = newTask.querySelector('.taskEdit');
    const dltTask = newTask.querySelector('.taskDlt');
    const formHeading = formBox.querySelector('.formHeading');
    const formDesc = formBox.querySelector('#newItemDes');
    const formCategory = formBox.querySelector('.formCategory');
    const formDate = formBox.querySelector('.formDate');
    const formTime = formBox.querySelector('.formTime');
    const formImportant = formBox.querySelector('#important');
    // line through on checked tasks 
    checkbox.addEventListener('change', () => {
        task.completed = checkbox.checked;
        renderCurrentCategory();
    });
    // display edit dlt button on click threedot 
    threeDot.addEventListener('click', (e) => {
        e.stopPropagation();
        taskSetting.classList.toggle('settingOpen');
    });
    // open formBox on click edit button
    editTask.addEventListener('click', () => {
        formBox.classList.add('showFormBox');
        formHeading.innerText = 'Edit Item here';
        formDesc.value = task.description;
        formCategory.value = task.category;
        formDate.value = task.date;
        formTime.value = task.time;
        formImportant.checked = task.important;

        taskBeingEdited = task;
    });
    // dltTask on click dlt button and restore items
    dltTask.addEventListener('click', () => {
        const taskIndex = tasks.indexOf(task)
        tasks.splice(taskIndex, 1)
        renderCurrentCategory();
        updateSidebarCounts();
    });
};

// hide edit dlt on click anywhere on page 
window.addEventListener('click', () => {
    const openSetting = document.querySelector('.settingOpen');
    if (openSetting) {
        openSetting.classList.remove('settingOpen');
    }
});

// filterd tasks to display
const renderTasks = (taskToRender) => {
    taskToRender.forEach(task => {
        renderTask(task);
    });
};

const updateSidebarCounts = () => {
    listBtn.forEach(btn => {
        const category = btn.dataset.category;

        const itemCount = tasks.filter(task => {
            return category === 'All Tasks' || task.category === category;
        }).length;

        const countElement = btn.querySelector('.itemsCount');
        countElement.innerText = `${itemCount} items`;
    });
};

listBtn.forEach(btn => {
    btn.addEventListener('click', () => {
        const category = btn.dataset.category;

        currentCategory = category;
        pageTitle.innerText = category;
        renderCurrentCategory();
    });
});

updateSidebarCounts();

// colecting form data 
form.addEventListener('submit', (event) => {
    event.preventDefault();

    let description = form.querySelector('#newItemDes').value;
    let category = form.querySelector('[name="category"]').value;
    let date = form.querySelector('[name="date"]').value;
    let time = form.querySelector('[name="time"]').value;
    let important = form.querySelector('[name="important"]').checked;
    const task = {
        description,
        category,
        date,
        time,
        important,
        completed: false
    };
    if (taskBeingEdited === null) {
        tasks.push(task);
    } else {
        taskBeingEdited.description = task.description;
        taskBeingEdited.category = task.category;
        taskBeingEdited.date = task.date;
        taskBeingEdited.time = task.time;
        taskBeingEdited.important = task.important;

        taskBeingEdited = null;
    }

    renderCurrentCategory()
    updateSidebarCounts();
    form.reset();
    formBox.classList.remove('showFormBox');
});

// sidebar toggle 
menuIcon.addEventListener('click', () => {
    aside.classList.toggle('sidebarShow');
    if (aside.classList.contains('sidebarShow')) {
        menuIcon.innerHTML = `<i data-lucide="X"></i>`;
        menuIcon.style.color = 'black';
    } else {
        menuIcon.innerHTML = `<i data-lucide="menu"></i>`;
        menuIcon.style.color = 'white';
    }
    lucide.createIcons();
});

// save data to local storage
const saveDataToLocalStorage = () => {
    const appData = {
        tasks,
    }
    localStorage.setItem('toDoList', JSON.stringify(appData));
};

const loadLocalStorageData = () => {
    let savedData = localStorage.getItem('toDoList');
    if (savedData) {
        savedData = JSON.parse(savedData);
        tasks.push(...savedData.tasks)
        renderCurrentCategory();
    };

};

document.addEventListener('DOMContentLoaded', loadLocalStorageData);