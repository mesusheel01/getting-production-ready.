import express from 'express'
import { errorHandler } from './middlewares/errorHandler.js'

const app = express()

app.use(express.json())
app.use(errorHandler)

app.get("/user", (req, res) => {
    if (!req.query.id) {
        throw new Error("User ID is required");
    }
    res.send("User found");
});

app.post("/signup", (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        throw new Error("Username and password are required");
    }
    res.send("User signed up");
})


app.listen(3000, () => {
    console.log('Server is running on port 3000')
})