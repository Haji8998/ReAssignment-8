document.addEventListener("DOMContentLoaded", function () {

    const addBtn = document.getElementById("addBtn");
    const taskInput = document.getElementById("taskInput");
    const taskList = document.getElementById("taskList");

    addBtn.addEventListener("click", function () {

        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a task");
            return;
        }

        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between";

        const span = document.createElement("span");
        span.textContent = taskText;

        // Toggle complete
        span.onclick = function () {
            span.style.textDecoration =
                span.style.textDecoration === "line-through"
                ? "none"
                : "line-through";
        };

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.className = "btn btn-danger btn-sm";

        delBtn.onclick = function () {
            li.remove();
        };

        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);

        taskInput.value = "";
    });

});