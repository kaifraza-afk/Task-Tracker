let tasks = [];

document.getElementById("task-input").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        const text = document.getElementById("task-input").value;
        if(text==="") return ;
        tasks.push({
            id: Date.now(),
            description: text,
            completed: false
        })
        renderTask();
        document.getElementById("task-input").value = "";
    }
})


function renderTask() {
    const list = document.getElementById("task-list");
    list.innerHTML = "";
    tasks.sort(function (a, b) {
        return a.completed - b.completed;
    })
    tasks.forEach(function (task) {
        const li = document.createElement("li");
        li.textContent = task.description;
        if (task.completed) {
            li.style.textDecoration = "line-through";
        }
        list.appendChild(li);
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        li.append(checkbox)
        checkbox.addEventListener("change", function () {
            task.completed = !task.completed
            renderTask()
        })

        const button = document.createElement("button");
        button.textContent = "🗑️";
        li.append(button);
        button.addEventListener("click", function () {
            tasks = tasks.filter(t => t.id !== task.id);
            renderTask()
        })
    })
}