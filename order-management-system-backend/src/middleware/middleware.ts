import type { NextFunction, Request, Response } from "express";
import jwt from 'jsonwebtoken'


interface UserRequest extends Request {
    user: {
        id: string
    }
}

interface JwtPayload {
    id: string;
}

export const userMiddleware = (req: UserRequest, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split('')[1]
    if (!token) {
        res.status(401).json({
            message: "Unauthorized"
        })
        return
    }
    const decode = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload
    req.user.id = decode.id
    next()
}


export const errorMiddleware = (err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log(err)

    res.status(500).json({
        message: "Server is down!"
    })
}