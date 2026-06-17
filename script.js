const btn1  = document.querySelector(".bubbling button")
const g1    = document.querySelector(".bubbling .grandparent")
const p1    = document.querySelector(".bubbling .parent")
const log1  = document.querySelector(".box1 .log")

const btn2  = document.querySelector(".capturing button")
const g2    = document.querySelector(".capturing .grandparent")
const p2    = document.querySelector(".capturing .parent")
const log2  = document.querySelector(".box2 .log")

const cards      = document.querySelector(".cards")
const form       = document.querySelector("#addForm")
const clearall   = document.querySelector(".clearall")
const cnt1       = document.querySelector(".cnt1")
const cnt2       = document.querySelector(".cnt2")
const searchInput = document.querySelector(".search input[type='text']")
const filterBtns  = document.querySelectorAll(".search button")
const toggle      = document.querySelector(".toggle")
const body        = document.querySelector("body")

let AllTasks       = []
let pending        = 0
let done           = 0
let currentEditIdx = null
let currentFilter  = "all"

const attrInput  = document.getElementById("attrDemo")
const attrOutput = document.getElementById("attr-output")

attrInput.addEventListener("input", () => {
    // input.value → JS property → reflects CURRENT live value typed by user
    // input.getAttribute("value") → HTML attribute → always the ORIGINAL default value set in HTML
    attrOutput.innerHTML = `
        <p><strong>input.value (property):</strong> "${attrInput.value}" — live, updates as you type</p>
        <p><strong>input.getAttribute("value") (attribute):</strong> "${attrInput.getAttribute("value")}" — always the original HTML default</p>
    `
})

toggle.addEventListener("click", () => {
    const isDark = body.getAttribute("data-theme") === "dark"
    if(isDark) {
        body.setAttribute("data-theme", "light")
        body.classList.remove("dark")
        toggle.classList.remove("toggled")
    } else {
        body.setAttribute("data-theme", "dark")
        body.classList.add("dark")
        toggle.classList.add("toggled")
    }
})

clearall.addEventListener("click", () => {
    AllTasks = []
    pending  = 0
    done     = 0
    cnt1.innerHTML = pending
    cnt2.innerHTML = done
    ui()
})

document.querySelector(".close-btn").addEventListener("click", () => {
    document.querySelector(".updatetask").classList.add("hidden")
})

document.querySelector("#editForm").addEventListener("submit", (e) => {
    e.preventDefault()
    AllTasks[currentEditIdx].title    = e.target[0].value
    AllTasks[currentEditIdx].category = e.target[1].value
    document.querySelector(".updatetask").classList.add("hidden")
    ui()
})

const edittask = (idx) => {
    currentEditIdx = idx
    const task = AllTasks[idx]
    document.querySelector(".updatetask input[type='text']").value = task.title
    document.querySelector(".updatetask select").value = task.category
    document.querySelector(".updatetask").classList.remove("hidden")
}

const donetask = (idx) => {
    if(AllTasks[idx].done) {
        done--
        pending++
    } else {
        done++
        pending--
    }
    AllTasks[idx].done = !AllTasks[idx].done

    const card = cards.querySelector(`[data-id="${idx}"]`)
    if(card) {
        card.setAttribute("data-status", AllTasks[idx].done ? "completed" : "pending")
    }

    cnt1.innerHTML = pending
    cnt2.innerHTML = done
    ui()
}

const deletetask = (idx) => {
    if(AllTasks[idx].done) {
        done--
        cnt2.innerHTML = done
    } else {
        pending--
        cnt1.innerHTML = pending
    }
    AllTasks.splice(idx, 1)
    ui()
}

cards.addEventListener("click", (e) => {
    const action = e.target.getAttribute("data-action")
    const idx    = parseInt(e.target.getAttribute("data-index"))

    if(action === "edit")   edittask(idx)
    if(action === "done")   donetask(idx)
    if(action === "delete") deletetask(idx)
})

const ui = () => {
    cards.innerHTML = ""
    const searchVal = searchInput.value.toLowerCase()

    const filtered = AllTasks.filter((elem) => {
        const matchSearch = elem.title.toLowerCase().includes(searchVal)
        const matchFilter = currentFilter === "all" || elem.category.toLowerCase() === currentFilter
        return matchSearch && matchFilter
    })

    filtered.forEach((elem) => {
        const realIndex = AllTasks.indexOf(elem)

        const card = document.createElement("div")
        card.className = "card"

        card.setAttribute("data-id",       realIndex)
        card.setAttribute("data-status",   elem.done ? "completed" : "pending")
        card.setAttribute("data-category", elem.category)

        console.log("id:",       card.dataset.id)
        console.log("status:",   card.dataset.status)
        console.log("category:", card.dataset.category)

        if(card.hasAttribute("data-status") && elem.done) {
            card.removeAttribute("data-status")
            card.setAttribute("data-status", "completed")
        }

        const title     = document.createElement("h1")
        const titleText = document.createTextNode(elem.title)
        title.appendChild(titleText)
        if(elem.done) {
            title.style.textDecoration = "line-through"
            title.style.opacity        = "0.5"
        }
        const btnDiv = document.createElement("div")
        btnDiv.className = "btn"

        const categoryBtn = document.createElement("button")
        categoryBtn.appendChild(document.createTextNode(elem.category))

        const doneBtn = document.createElement("button")
        doneBtn.className = "done"
        doneBtn.setAttribute("data-action", "done")
        doneBtn.setAttribute("data-index",  realIndex)
        doneBtn.appendChild(document.createTextNode(elem.done ? "Completed" : "Done"))

        const deleteBtn = document.createElement("button")
        deleteBtn.className = "delete"
        deleteBtn.setAttribute("data-action", "delete")
        deleteBtn.setAttribute("data-index",  realIndex)
        deleteBtn.appendChild(document.createTextNode("Delete"))

        btnDiv.append(categoryBtn, doneBtn, deleteBtn)

        if(!elem.done) {
            const editBtn = document.createElement("button")
            editBtn.className = "edit"
            editBtn.setAttribute("data-action", "edit")
            editBtn.setAttribute("data-index",  realIndex)
            editBtn.appendChild(document.createTextNode("Edit"))
            btnDiv.prepend(editBtn)
        }
        const badge = document.createElement("span")
        badge.className = "badge"
        badge.appendChild(document.createTextNode(elem.done ? "✅ done" : "🕐 pending"))
        title.after(badge)

        card.append(title, btnDiv)
        cards.appendChild(card)
    })
}

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const title    = e.target[0].value
    const category = e.target[1].value
    if(title.trim() === "") return
    const obj = { title, category, done: false }
    AllTasks.push(obj)
    pending++
    cnt1.innerHTML = pending
    ui()
    e.target[0].value = ""
    e.target[1].value = "work"
})

searchInput.addEventListener("input", () => { ui() })

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterBtns.forEach(b => b.classList.remove("active-filter"))
        btn.classList.add("active-filter")
        currentFilter = btn.textContent.toLowerCase()
        ui()
    })
})

const demoDiv   = document.createElement("div")
demoDiv.textContent = "demo"
document.body.appendChild(demoDiv)    

const beforeEl  = document.createElement("p")
beforeEl.textContent = "before"
demoDiv.before(beforeEl)               

const afterEl   = document.createElement("p")
afterEl.textContent = "after"
demoDiv.after(afterEl)                

const replacer  = document.createElement("p")
replacer.textContent = "replaceWith"
demoDiv.replaceWith(replacer)         

replacer.remove()                  
beforeEl.remove()
afterEl.remove()

// EVENT BUBBLING
// event starts at clicked element → travels UP to ancestors
// order: Child → Parent → Grandparent
btn1.addEventListener("click", () => { log1.innerHTML = ""; log1.innerHTML += "Child → " })
p1.addEventListener("click",   () => { log1.innerHTML += "Parent → " })
g1.addEventListener("click",   () => { log1.innerHTML += "Grandparent" })

// EVENT CAPTURING
// event starts at ROOT → travels DOWN to the target
// third argument `true` switches listener to capturing phase
// order: Grandparent → Parent → Child
g2.addEventListener("click",   () => { log2.innerHTML = ""; log2.innerHTML += "Grandparent → " }, true)
p2.addEventListener("click",   () => { log2.innerHTML += "Parent → " }, true)
btn2.addEventListener("click", () => { log2.innerHTML += "Child" }, true)