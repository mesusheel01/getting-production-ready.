import express from 'express'
import dotenv from 'dotenv'
import userRouter from './routes/userRoute'
import orderRouter from './routes/orderRoute'
dotenv.config()

const app = express()


const port = process.env.PORT || 3000

app.use(express.json()) // accept json body

app.get('/', (req, res) => {
    res.send("Server is running!")

})
// api/user -> user
app.use('/api/user', userRouter)
// api/order -> order
app.use('/api/order', orderRouter)

//listing 
app.listen(port, () => {
    console.log(`Server is running on  http://localhost:${port}`)
})

