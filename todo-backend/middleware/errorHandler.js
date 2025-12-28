

export const errorHandler = (err, req, res, next) => {
    console.log(err)
    return res.status(500).json({ message: 'Server is down!' })
}