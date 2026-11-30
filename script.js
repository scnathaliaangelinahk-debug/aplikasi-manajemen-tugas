function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Tugas tidak boleh kosong!");
        return;
    }

    const li = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task + " ";

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";

    editButton.onclick = function() {
        const newTask = prompt("Ubah tugas:", taskText.textContent.trim());

        if (newTask !== null && newTask.trim() !== "") {
            taskText.textContent = newTask.trim() + " ";
        }
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Hapus";

    deleteButton.onclick = function() {
        if (confirm("Yakin ingin menghapus tugas ini?")) {
            li.remove();
        }
    };

    li.appendChild(taskText);
    li.appendChild(editButton);
    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
