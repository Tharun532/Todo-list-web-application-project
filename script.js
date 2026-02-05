let todoArray = [
    { task: "i want to complete breakfast", time: "8am" },
    { task: "i want to go college", time: "9:30am" },
    { task: "i want to complete lunch", time: "12am" },
    { task: "i want to play cricket", time: "4:30pm" },
    { task: "i want to do revision todays classes", time: "7-8pm" }
];

// Display tasks
function display() {
    let trs = "";
    for (let ind in todoArray) {
        trs += `
        <tr>
            <td>${todoArray[ind].task}</td>
            <td>${todoArray[ind].time}</td>
            <td>
                <button onclick="deleteTask(${ind});" class="btn btn-danger btn-sm">Delete</button>
            </td>
            <td>
                <button onclick="editTask(${ind});" class="btn btn-primary btn-sm">Edit</button>
            </td>
        </tr>
        `;
    }

    let refElem = document.getElementById("ref");
    refElem.innerHTML = `
        <table class="table table-bordered">
            <tr>
                <th>Task</th>
                <th>Time</th>
                <th>Delete</th>
                <th>Edit</th>
            </tr>
            ${trs}
        </table>
    `;
}

display();

// Delete task
function deleteTask(i) {
    todoArray.splice(i, 1);
    display();
}

// Add task
function addTask(e) {
    e.preventDefault();

    let myform = document.forms.addForm;
    let taskTextBoxElem = myform.taskTextBox;
    let timeTextBoxElem = myform.timeTextBox;

    let obj = {
        task: taskTextBoxElem.value,
        time: timeTextBoxElem.value
    };

    todoArray.push(obj);
    display();

    // clear inputs
    taskTextBoxElem.value = "";
    timeTextBoxElem.value = "";
}

// Edit task (ENABLE EDIT)
function editTask(i) {
    let oldTask = todoArray[i].task;
    let oldTime = todoArray[i].time;

    let newTask = prompt("Edit Task:", oldTask);
    let newTime = prompt("Edit Time:", oldTime);

    if (newTask === null || newTime === null) {
        return;
    }

    todoArray[i].task = newTask;
    todoArray[i].time = newTime;

    display();
}
