const formCreate = document.getElementById('form-create')
const formEdit = document.getElementById('form-edit')
const listGroupTodo = document.getElementById('list-group-todo')
// const messageCreate = document.getElementById('message-create')
const time = document.getElementById('time')
const modal = document.getElementById('modal')
const overlay = document.getElementById('overlay')
/* time elements */
const fullDay = document.getElementById('full-day')
const hourEl = document.getElementById('hour')
const minuteEl = document.getElementById('minute')
const secondEl = document.getElementById('second')
const closeEl = document.getElementById('close')

let editItemId 



const months =[
    'January',
    'February',
    'March',
    'Aprel',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
]

const times = new Date()
const today = times.getDate() < 10 ? "0" + times.getDate() : times.getDate()
const month = (times.getMonth() + 1) < 10 ? "0" + (times.getMonth() + 1) : (times.getMonth() + 1)
const year = times.getFullYear()

const hours = times.getHours() < 10 ? "0" + times.getHours() : times.getHours()
const minute = times.getMinutes() < 10 ? "0" + times.getMinutes() : times.getMinutes()
const second = times.getSeconds() < 10 ? "0" + times.getSeconds() : times.getSeconds()


fullDay.innerHTML = `${today} ${months[month]}, ${year}`

hourEl.innerHTML = `${hours}`
minuteEl.innerHTML = `${minute}`
secondEl.innerHTML = `${second}`


//  chek - bunda application ichidagi localStorage da qiymat bo'lsa shuni brauzerga ko'chirib beradi agar bo'lmasa bo'sh qiymat turadi
let todos = JSON.parse(localStorage.getItem('list')) ? JSON.parse(localStorage.getItem('list')) : [] 
// console.log(todos);



//  set Todos to Localstorage
function setTodos() {
    localStorage.setItem('list', JSON.stringify(todos))
}




//  show todos - bu todo li yaratadi
function showTodos() {
    const todos = JSON.parse(localStorage.getItem('list'))

    listGroupTodo.innerHTML = ''
        todos.forEach((item, i) => {
        listGroupTodo.innerHTML += `
        <li ondblclick="setCompleted(${i})" class="list-group-item d-flex justify-content-between ${item.completed == true ? 'complated': ''}">
            ${item.text}
            <div class="todo-icons">
                <span class="opacity-50 me-2">
                    ${hours}:${minute}, ${today}.${month}.${year}
                </span>
                <img onclick=(editTodo(${i})) src="./img/edit.svg" alt="edit icon" width="25" height="25">
                </span>
                <img onclick=(deleteTodo(${i})) src="./img/delete.svg" alt="delete icon" width="25" height="25">
            </div>
        </li>`
    });
}

document.addEventListener("DOMContentLoaded", showTodos);


//  show error
function showMessage(where, message) {
    document.getElementById(`${where}`).textContent = message // (where - da aynan qaysi joydan kelishi aniqlanadi yani qaysidir element ichiga tegishli id yoki class orqali), (message - da esa kiritiladigan qiymat beriladi) bularga misol qilib 66 qatorda ishlatilgan.

    setTimeout(() => {
        document.getElementById(`${where}`).textContent = ''  //bu funksiyada xato narsa brauzerda qolib ketmasligi uchun berilgan sekund ichida yo'qolishini belgilaydi
    }, 2500)
}

// get Todos - bunda form ni ishga tushirganda yani buttonni submit qilganda birinchi kamandamiz refreshni oldini oladi keyingisi input ichidagi qiymatni oladi.
formCreate.addEventListener('submit', (e) => {
    e.preventDefault()
    const todoText = formCreate['input-create'].value.trim() // oxirgi (trim()) kamandasi oddiy space bosganda da ham hisoblamaslikni ishga tushiradi
    formCreate.reset() // bunda inputga qiymat kiritib submit qilganda ichidagi qiymatni tozalab qo'yadi.
    
    if (todoText.length) {
        todos.push({text: todoText, time: `${hours}:${minute}, ${today}.${month}.${year}`, completed: false}) // bunda obyektni arrayga push qilamiz
        setTodos() // bu funksiya orqali list kiyidan foydalanib localstorage ga joylaymiz
        showTodos() // bu funksiya orqali bo'lsa localstorage dan qiymat olamiz.
        
    }else{
        showMessage("message-create", "Please, Enter some todo...")
    }
})

//  delete todo - bu delete qiladi 
function deleteTodo(id) {
    const deletedTodos = todos.filter((item, i) =>{
        return i !== id //faqat i indeksi idga teng bo‘lmagan todolar saqlab qolinsin, idga teng bo‘lgani esa o‘chib ketsin. Ya’ni, biz o‘chirmoqchi bo‘lgan todoni olib tashlaymiz.


    })
    todos = deletedTodos
    setTodos()
    showTodos()
}

function setCompleted(id) {
    
    const completedTodos = todos.map((item, i) => {
        if (id == i) {
            return {...item, completed: item.completed == true ? false : true}
        }else{
            return {...item}
        }
    })
    todos = completedTodos
    setTodos()
    showTodos()
}

//  editTodo - bunda edit knopkasini bosganda popap oyna chiqadi va osha oyna orqali inputda yozilgan narsani o'zgartirish mumkin

function editTodo(id) {
    open()
    editItemId = id
}

function open() {
    modal.classList.remove('hidden')
    overlay.classList.remove('hidden')
}
function close() {
    modal.classList.add('hidden')
    overlay.classList.add('hidden')   
}

overlay.addEventListener('click', close) // bu kod orqali escape bosilganda modal oyna yopiladi
closeEl.addEventListener('click', close) // bu kod orqali escape bosilganda modal oyna yopiladi

document.addEventListener('keydown', (e) => {
    if (e.which == 27) {
        close() // bu kod orqali escape bosilganda modal oyna yopiladi
    }
})


//  edit Form
formEdit.addEventListener('submit', (e) => {
    e.preventDefault()
    const todoText = formEdit['input-edit'].value.trim() // oxirgi (trim()) kamandasi oddiy space bosganda da ham hisoblamaslikni ishga tushiradi
    formEdit.reset() // bunda inputga qiymat kiritib submit qilganda ichidagi qiymatni tozalab qo'yadi.
    
    if (todoText.length) {
        todos.splice(editItemId, 1, {
        text: todoText, 
        time: `${hours}:${minute}, ${today}.${month}.${year}`, completed: false}) // bunda obyektni arrayga push qilamiz
        setTodos() // bu funksiya orqali list kiyidan foydalanib localstorage ga joylaymiz
        showTodos() // bu funksiya orqali bo'lsa localstorage dan qiymat olamiz.
        close() // bunda hamma ishlarni qilib bo'lgandan kegin edit oynani yopadi
        
    }else{
        showMessage("message-edit", "Please, Enter some todo...")
    }
})