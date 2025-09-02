let button = document.getElementById("button");
let input = document.getElementById("to-do");
let container_list = document.querySelector(".container-list")
let li_todo= document.querySelector("li")

//create an element li and put input.value inside, after add to ul 
//create a element span with "x" 
button.addEventListener("click", () => {
    if (input.value == "") {
        alert ("No esta ingresando ninguna tarea")
    }
    else {
        let li = document.createElement("li")
        li.textContent = input.value
        container_list.appendChild(li)
        let span = document.createElement("span")
        span.innerHTML = "\u00d7"; //o "x"
        li.appendChild(span)
    }
    input.value = ""
    saveData()
}) 

input.addEventListener("keypress", (event)=> {
    if (event.key === "Enter") {
        button.click()
    }
}) 

//If the class is checked this class remove and vice versa
container_list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked")
    }
    saveData()
})

//If clic span this remove
container_list.addEventListener("click", (e) => {
    if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove()
    }
        saveData()
})

// Save the current task list (innerHTML) to localStorage
const saveData = () => {
    localStorage.setItem("data",container_list.innerHTML)
};

// Load and display saved tasks from localStorage
const showTask = () => {
    container_list.innerHTML= localStorage.getItem("data")
}

showTask()
