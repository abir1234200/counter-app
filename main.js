const incBtn = document.querySelector('.inc')
const decBtn = document.querySelector('.dec')
const resetBtn = document.querySelector('.reset')
const result = document.querySelector('.output')

let count = 0

function update() {
    result.style.color = count > 0 ? "green" : count < 0 ? "red" : "gray"
}

function plus() {
    result.innerHTML = ++count
    update()
}

function minus() {
    result.innerHTML = --count
    update()
}

function reset() {
    count = 0
    result.innerHTML = count
    update()
}

incBtn.addEventListener('click', plus)
decBtn.addEventListener('click', minus)
resetBtn.addEventListener('click', reset)