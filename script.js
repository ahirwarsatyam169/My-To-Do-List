const writeTask = document.querySelector("#write-task");
const add_btn = document.querySelector("#add-btn");
const task_ul = document.querySelector("#task-ul");

writeTask.innerHTML = "";
loadTasks();
function saveTasks(){
    localStorage.setItem("tasks", task_ul.innerHTML);
}
function loadTasks(){
    task_ul.innerHTML = localStorage.getItem("tasks") || "";
}

add_btn.addEventListener("click", function () {
    addtask();
})




function addtask() {
        if (writeTask.value === "") return;
        let taskLi = document.createElement("li");

        let textSpan = document.createElement("span")
        textSpan.textContent = writeTask.value

        let remove_btn = document.createElement("button")
        remove_btn.textContent = "x"
        remove_btn.classList.add("remove-btn")

        taskLi.appendChild(textSpan)
        taskLi.appendChild(remove_btn)
        task_ul.appendChild(taskLi);

        writeTask.value = "";
        saveTasks()

};




writeTask.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addtask();

    }
    else {
        return;
    }
})

task_ul.addEventListener("click", function (e) {
    let li = e.target.closest("li");

    if (e.target.tagName === "BUTTON"){
        e.target.parentElement.remove();
        saveTasks();
        return;
    }
    if (li) {
        li.querySelector("span").classList.toggle("line")
        saveTasks();
    }
})
