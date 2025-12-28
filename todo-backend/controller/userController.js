import { Router } from "express";
import { errorHandler } from "../middleware/errorHandler.js";
import { User } from "../db/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const userController = Router()

//signup

userController.post('/signup', errorHandler, async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" })
    }
    const user = await User.findOne({ email })

    if (user) {
        return res.status(400).json({ message: "User already exists" })
    }
    const hashedPassword = await bcrypt.hash(password, 9);
    const newUser = await User.create({ email, password: hashedPassword })

    const token = jwt.sign({ id: newUser._id, email: newUser.email }, process.env.JWT_SECRET, { expiresIn: '1d' })
    // console.log(token)
    return res.status(201).json({ message: "User created successfully", token })
})


userController.post('/signin', errorHandler, async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" })
    }
    const user = await User.findOne({ email })

    if (!user) {
        return res.status(400).json({ message: "User not found" })
    }
    const isPasswordMatched = await bcrypt.compare(password, user.password)
    if (!isPasswordMatched) {
        return res.status(400).json({ message: "Invalid credentials" })
    }
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' })
    return res.status(200).json({ message: "User logged in successfully", token })
})


export default userController
