import { Router } from "express"
import orderController from "../controller/order.controller"


const orderRouter = Router()


orderRouter.use('/', orderController)

export default orderRouter
