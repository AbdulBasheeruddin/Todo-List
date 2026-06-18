let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

button.addEventListener("click", addTask);

function addTask() {
  let task = input.value;

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  // Create a list item
  let li = document.createElement("li");
  li.innerText = task;

  // Mark task as completed
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // Create Delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";

  // Delete task
  deleteBtn.addEventListener("click", function (event) {
    event.stopPropagation(); // Prevent li click event
    li.remove();
  });

  // Add some space before the button
  li.append(" ");

  // Add Delete button inside li
  li.appendChild(deleteBtn);

  // Add li to the list
  list.appendChild(li);

  // Clear the input box
  input.value = "";

  // Place the cursor back in the input
  input.focus();
}
