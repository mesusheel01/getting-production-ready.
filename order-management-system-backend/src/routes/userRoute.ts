import { Router } from "express";
import userController from "../controller/user.controller";


const userRouter = Router()


userRouter.use('/', userController)

export default userRouter