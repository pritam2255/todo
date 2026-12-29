const input = document.querySelector('input')
const btn = document.querySelector('#btn')
const output = document.querySelector('#output')

const todo = []

function check(todo, inputVal) {
    if (inputVal === '') return false
    for (let i = 0; i < todo.length; i++) {
        if (inputVal === todo[i]) {
            alert("Seat already booked")
            return false
        }
    }
    return true
}

function delTodo(i) {
    todo.splice(i, 1)
    display()
    console.log(todo)
}

function display() {
    output.innerHTML = ""
    for (let i = 0; i < todo.length; i++) {
        output.innerHTML +=
            `<div class='out'>
                    <div class='title no-scrollbar'>${todo[i]}</div>
                    <button class='del' onclick='delTodo(${i})'> 
                    <img src="./images/delete.svg"> </button> 
            </div>`
    }
}

function add() {
    const inputVal = input.value.trim()
    if (check(todo, inputVal)) {
        todo.push(inputVal)
        console.log("todo", todo)
        display()
    }
    input.value = ''
}

btn.addEventListener("click", add)

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') add()
})