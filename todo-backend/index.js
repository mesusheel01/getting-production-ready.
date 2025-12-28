import express from 'express'
import userRouter from './routes/userRoute.js'
import todoRouter from './routes/taskRoute.js'
import dbConnect from './db/index.js'
import dotenv from 'dotenv'


dotenv.config()
dbConnect()


const app = express()
const port = 3000;

app.use(express.json())

app.get('/', (req, res) => {
    res.send("Hi server is live!")
})
// user routes
app.use('/user', userRouter)
// todo routes
app.use('/todo', todoRouter)


app.listen(port, () => {
    console.log(`The server is listening on http://localhost:${port}`)
})