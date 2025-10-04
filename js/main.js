// Ambil elemen dari HTML
const form = document.getElementById("todo_form");
const todo_input = document.getElementById("todo_input");
const date_input = document.getElementById("date_input");
const todo_list = document.getElementById("todo_list");
const filter_input = document.getElementById("filter_input");

// Event saat form di-submit
form.addEventListener("submit", function (e) {
    e.preventDefault(); // Mencegah reload halaman saat submit

    const task = todo_input.value.trim();
    const date = date_input.value;

    if (task === "" || date === "") {
        alert("Tolong masukkan tugas dan tanggal");
        return;
    }

    // Buat elemen li baru untuk menampilkan tugas
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = `${task} (Due: ${date})`;

    // Tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Hapus";
    deleteBtn.className = "delete-button";

    deleteBtn.onclick = () => {
        if (confirm("Apakah Anda yakin ingin menghapus tugas ini?")) {
            li.remove();
        }
    };

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todo_list.appendChild(li);

    // Reset form
    todo_input.value = "";
    date_input.value = "";
});

// Event untuk filter tugas
filter_input.addEventListener("keyup", function () {
  const filterValue = filter_input.value.toLowerCase();
  const tasks = todo_list.getElementsByTagName("li");

  for (let i = 0; i < tasks.length; i++) {
    const span = tasks[i].getElementsByTagName("span")[0]; // ambil teks tugas aja
    const taskText = span.textContent.toLowerCase();

    if (taskText.includes(filterValue)) {
      tasks[i].style.display = ""; // tampilkan
    } else {
      tasks[i].style.display = "none"; // sembunyikan
    }
  }
});
