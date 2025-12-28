import { Router } from "express";
import todoController from "../controller/todoController.js";

const taskRouter = Router()

taskRouter.use('/', todoController)

export default taskRouter