// All Dom
let main1 = document.querySelector('.main1')
let main2 = document.querySelector('.main2')
let todoInput = document.querySelector('.todoInput')
let errorTodo = document.querySelector('.errorTodo')
let allTodo = document.querySelector('.allTodo')

let count = document.querySelector('.count')
let i = 0
count.innerHTML = i


let handleBtn = () => {
    if (!todoInput.value) {
        errorTodo.innerHTML = 'Please Write Your Notes  !!'
    } else {
        errorTodo.innerHTML = ''

        i++
        count.innerHTML = i
        if (i == 6) {
            main1.style.display = 'none'
            main2.style.display = 'block'
        } else {
            // create tag
            let singleTodo = document.createElement('div')
            let input = document.createElement('input')
            let editBtn = document.createElement('button')
            let deleteBtn = document.createElement('button')
            let doneBtn = document.createElement('button')

            // appendChild / create kora tag kothay ba kar moddhe jeye bosbe
            allTodo.appendChild(singleTodo)
            singleTodo.appendChild(input)
            singleTodo.appendChild(editBtn)
            singleTodo.appendChild(deleteBtn)
            singleTodo.appendChild(doneBtn)

            // adding className / create kora tag er class name bosbe
            singleTodo.classList.add('singleTodo')
            editBtn.classList.add('editBtn')
            deleteBtn.classList.add('deleteBtn')
            doneBtn.classList.add('doneBtn')

            // adding content
            editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>'
            deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>'
            doneBtn.innerHTML = '<i class="fa-solid fa-square-check"></i>'

            input.value = todoInput.value
            todoInput.value = ''

            // set attribute / readonly
            input.setAttribute('readonly', 'readonly')


            //deleteBtn
            deleteBtn.addEventListener('click', () => {
                i--
                count.innerHTML = i
                singleTodo.remove()
            })

            // editBtn
            editBtn.addEventListener('click', () => {
                editBtn.classList.toggle('edit')
                if (editBtn.classList[1] == 'edit') {
                    input.removeAttribute('readonly', 'readonly')
                    editBtn.innerHTML = '<i class="fa-solid fa-floppy-disk"></i>'
                } else {
                    input.setAttribute('readonly', 'readonly')
                    editBtn.innerHTML = '<i class="fa-regular fa-pen-to-square"></i>'
                }
            })
        }



    }
}



let handleBack = () => {
    window.location.reload()
}