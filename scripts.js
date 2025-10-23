let userValue = document.getElementById("taskInput");
let taskCon = document.getElementById("taskList");
let task = [];

function addBtn(){
    let todo = userValue.value;
      task.push(todo);
      let li = document.createElement("li");
      li.id = `items`;
      li.innerHTML = `<p>${todo}</p><i class="fa-solid fa-trash can"></i>`
      taskCon.appendChild(li)
    }

let delList = document.getElementById("delIndex");
    


taskCon.addEventListener("click", function(e){
  if(e.target.closest(".can")){
    const index = Array.from(document.querySelectorAll("li")).indexOf(e.target.closest("li"));
    console.log(index)

    task.splice(index, 1);

    let li = document.querySelectorAll("li");
    li[index].remove();
  }
})
  

