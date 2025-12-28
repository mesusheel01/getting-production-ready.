import { Router } from "express";
import userController from "../controller/userController.js";

const userRouter = Router()

userRouter.use('/', userController)

export default userRouter