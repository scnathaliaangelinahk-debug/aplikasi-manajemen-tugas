function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTaskElement(task);
    });
}

function saveTasks() {
    const tasks = [];

    document.querySelectorAll("#taskList li span").forEach(item => {
        tasks.push(item.textContent.trim());
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTaskElement(task) {
    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task + " ";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    editButton.onclick = function() {
        const newTask = prompt("Ubah tugas:", taskText.textContent.trim());

        if (newTask !== null && newTask.trim() !== "") {
    taskText.textContent = newTask.trim() + " ";
    saveTasks();
    alert("Tugas berhasil diperbarui!");
}
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Hapus";

    deleteButton.onclick = function() {
        if (confirm("Yakin ingin menghapus tugas ini?")) {
            li.remove();
            saveTasks();
        }
    };

    li.appendChild(taskText);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);
}

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Silakan masukkan nama tugas terlebih dahulu sebelum menekan tombol Tambah!");
        return;
    }

    const existingTasks = [];
    document.querySelectorAll("#taskList li span").forEach(item => {
        existingTasks.push(item.textContent.trim());
    });

    if (existingTasks.some(item => item.toLowerCase() === task.toLowerCase())) {
        alert("Tugas sudah ada! Silakan masukkan tugas yang berbeda.");
        return;
    }

    createTaskElement(task);
    saveTasks();
    input.value = "";
}
loadTasks();
