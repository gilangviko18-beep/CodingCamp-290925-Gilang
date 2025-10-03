///Initialize an empty array to store todo items
let todos = [];

function addTodo() {

    ///Get input values
    const todoInput = document.getElementById('todo-input');
    const todoDate = document.getElementById('todo-date');

    ///Validate input
    if (validateInput(todoInput.value, todoDate.value)) {
        let todo = {task: todoInput.value, date: todoDate.value};
        todos.push(todo);
        console.log(todos);

        ///Render the updated todo list
        renderTodo();
}

function renderTodo() {

    ///Get the todo list element
    const todoList = document.getElementById('todo-list');

    //Clear the existing list
    todoList.innerHTML = '';

    //Render each todo item
    todos.forEach((todo, index) => {
        todoList.innerHTML += `<li class="border p-2 mb-2 flex justify-between items-center">
            <div>
                <p class="font-bold">${todo.task}</p>
                <p class="text-sm text-gray-500">${todo.date}</p>
            </div>
            <button onclick="deleteTodo(${index})" class="bg-red-500 text-white p-1 rounded">Delete</button>
        </li>`;
    });
}

function deleteTodo(index) {
  // Hapus 1 item dari array todos berdasarkan index
  todos.splice(index, 1);

  // Render ulang list setelah dihapus
  renderTodo();
}
window.deleteTodo = deleteTodo;

function deleteAllTodo() {

///Clear the entire todo array
todos = [];

///Re-render the empty todo list
renderTodo();
}
window.deleteAllTodo = deleteAllTodo;

function filterTodo() {
  const keyword = document.getElementById("filter-keyword").value.toLowerCase();
  const filterDate = document.getElementById("filter-date").value;
  const todoList = document.getElementById("todo-list");

  todoList.innerHTML = '';

  // filter berdasarkan kata & tanggal
  const filtered = todos.filter(todo => {
    const matchKeyword = keyword === '' || todo.task.toLowerCase().includes(keyword);
    const matchDate = filterDate === '' || todo.date === filterDate;
    return matchKeyword && matchDate;
  });

  if (filtered.length === 0) {
    todoList.innerHTML = `<p class="text-center text-gray-500">Tidak ada todo yang cocok.</p>`;
    return;
  }

  filtered.forEach((todo, index) => {
    todoList.innerHTML += `
      <li class="border p-2 mb-2 flex justify-between items-center rounded-lg shadow-sm">
        <div>
          <p class="font-bold">${todo.task}</p>
          <p class="text-sm text-gray-500">${todo.date}</p>
        </div>
        <button onclick="deleteTodo(${index})" 
          class="bg-red-500 hover:bg-red-600 text-white p-1 rounded transition">
          Delete
        </button>
      </li>
    `;
  });
}

window.filterTodo = filterTodo;

function resetFilter() {
  document.getElementById("filter-keyword").value = '';
  document.getElementById("filter-date").value = '';
  renderTodo(); // tampilkan semua kembali
}
window.resetFilter = resetFilter;


///Validate input fields
function validateInput(todo, date) {

    ///Check if fields are empty
    if (!todo === '' || !date ==='') {

        ///Show an alert if validation fails
        alert("Please fill in all fields.");
        return false;
    }

    ///Input is valid
    return true;
}
}