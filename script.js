function addTask() {

    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText !== "") {

        const ul = document.getElementById("todoList");

        const li = document.createElement("li");

        // Create task text
        const span = document.createElement("span");
        span.textContent = taskText;

        // Create checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.style.width = "auto";

        checkbox.onchange = updateProgress;

        // Create edit button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editTask(span);

        // Create delete button
        const removeButton = document.createElement("button");
        removeButton.textContent = "Delete";
        removeButton.onclick = () => removeTask(li);

        // Add everything to the task
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editButton);
        li.appendChild(removeButton);

        ul.appendChild(li);

        input.value = "";

        updateProgress();

    }
    else {
        alert("Please enter a valid task.");
    }
}

function editTask(span) {

    const newTask = prompt("Edit your task:",span.textContent);

    if(newTask !== null && newTask.trim() !== "") {
        span.textContent = newTask.trim();
    }
}


function removeTask(task) {

    const ul = document.getElementById("todoList");

    ul.removeChild(task);

    updateProgress();
}

function updateProgress() {
    const tasks = document.querySelectorAll("#todoList li");

    const total = tasks.length;

    const completed = document.querySelectorAll(
        "#todoList li input[type='checkbox']:checked"
    ).length;

    const percentage = total === 0
        ? 0
        : (completed / total) * 100;

    document.getElementById("taskCount").textContent =
        completed + " / " + total + " tasks completed";

    document.getElementById("progress").style.width =
        percentage + "%";
}