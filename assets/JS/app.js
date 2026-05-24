const cl = console.log;

const todoArr = [
  {
    todoId: 1,
    todoItem: "Learn HTML",
  },
  {
    todoId: 2,
    todoItem: "Practice CSS",
  },
  {
    todoId: 3,
    todoItem: "Study JavaScript",
  },
  {
    todoId: 4,
    todoItem: "Build Todo CRUD App",
  },
  {
    todoId: 5,
    todoItem: "Learn Angular Basics",
  },
];

const todoform = document.getElementById("todoform");
const todoItemcontrol = document.getElementById("todoItem");
const todoList = document.getElementById("todoList");

//templating

function templating(arr) {
  let result = "";

  arr.forEach((ele) => {
    result += `<li class="list-group-item d-flex justify-content-between">
                  <div>
                    <strong>${ele.todoItem}</strong>
                  </div>
                  <div>
                    <i class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                    <i class="fa-solid fa-trash fa-2x text-danger"></i>
                  </div>
                </li>`;
  });
  todoList.innerHTML = result;
}
templating(todoArr);

//creat todo

function onsubmit(e) {
  e.preventDefault();
  let newObj = {
    todoId: Date.now().toString(),
    todoItem: todoItemcontrol.value,
  };

  let li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between";
  li.id = newObj.todoId;

  li.innerHTML = `<div>
                    <strong>${newObj.todoItem}</strong>
                  </div>
                  <div>
                    <i class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                    <i class="fa-solid fa-trash fa-2x text-danger" onclick="btnRemove(this)"></i>
                  </div>`;

  todoList.append(li);

  swal.fire({
    title: `Todo Item ${newObj.todoItem} Add Successfuly`,
    icon: "success",
    timer: 3000,
  });

  todoform.reset();
}

// todo Remove

// function btnRemove(ele) {
//   let remove = ele.closest(li).id;

//   let getindex = todoArr.findIndex((ele) => {
//     return ele.todoId === remove;
//   });
//   removeitem = todoArr.splice(getindex, 0);
// }

todoform.addEventListener("submit", onsubmit);
