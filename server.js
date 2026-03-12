const express = require("express")
const cors = require("cors")
const { v4: uuidv4 } = require("uuid/dist/esm-node/uuid")
const path = require("path")

const app = express()
app.use(cors())
app.use(express.json())

// База данных в памяти
let tasks = []

// Главная страница
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"))
})

// Создать задачу
app.post("/tasks", (req, res) => {
    const { title, description } = req.body
    const task = { id: uuidv4(), title, description, status: "todo", createdAt: new Date() }
    tasks.push(task)
    res.json(task)
})

// Получить все задачи
app.get("/tasks", (req, res) => res.json(tasks))

// Удалить задачу
app.delete("/tasks/:id", (req, res) => {
    tasks = tasks.filter(t => t.id !== req.params.id)
    res.json({ message: "Task deleted" })
})

app.listen(5000, () => console.log("Server running on http://localhost:5000"))