import { Router } from "express";
import { errorHandler } from "../middleware/errorHandler.js";
import { userMiddleware } from "../middleware/userMiddleware.js";
import { Todo } from "../db/index.js";

const todoController = Router()

todoController.use(userMiddleware)

// get todo by id
todoController.get('/:id', errorHandler, async (req, res) => {
    const todoID = req.params.id
    console.log(todoID)
    const todo = await Todo.findById(todoID)
    return res.status(200).json({ todo })
})

// get all todos

todoController.get('/', errorHandler, async (req, res) => {
    const todos = await Todo.find()
    return res.status(200).json({ todos })
})
// create todo
todoController.post('/', errorHandler, async (req, res) => {
    const { title, description } = req.body
    const userId = req.userId
    if (!title || !description) {
        return res.status(400).json({ message: "Title and description are required" })
    }
    const todo = await Todo.create({ title, description, userId })
    return res.status(201).json({ todo })
})
// update todo
todoController.put('/:id', errorHandler, async (req, res) => {
    const todoId = req.params.id
    const { title, description, isCompleted } = req.body
    const todo = await Todo.findById(todoId)

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" })
    }

    todo.title = title
    todo.description = description
    todo.isCompleted = isCompleted
    await todo.save()
    return res.status(200).json({ todo })
})
// delete todo
todoController.delete('/:id', errorHandler, async (req, res) => {
    const todoId = req.params.id
    const todo = await Todo.findByIdAndDelete(todoId)
    return res.status(200).json({ todo })
    // delete all todos
})
todoController.delete('/', errorHandler, async (req, res) => {
    const userId = req.userId
    const todo = await Todo.deleteMany({ userId })
    return res.status(200).json({ todo })
})

todoController.get('/done/populate', async (req, res) => {
    const todos = await Todo.find({ isCompleted: true }).populate('userId', 'email');
    return res.status(200).json({ todos })
})

todoController.get('/done/aggregate', async (req, res) => {
    const todos = await Todo.aggregate([
        { $match: { isCompleted: true } },
        {
            $lookup: {
                from: "users",
                localField: "userId",
                foreignField: "_id",
                as: "user"
            }
        },
        { $unwind: "$user" },
        {
            $project: {
                title: 1,
                isCompleted: 1,
                email: "$user.email"
            }
        }
    ])
    return res.status(200).json({ todos })
})
export default todoController