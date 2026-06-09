const jwt = require('jsonwebtoken')
const ApiError = require('../utils/api-error')

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw ApiError.Unauthorized("Token mavjud emas!")
        }

        const token = authHeader.split(' ')[1]
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.userId = decoded.id
        next()
    } catch (error) {
        next(ApiError.Unauthorized("Token noto'g'ri yoki muddati o'tgan!"))
    }
}

module.exports = authMiddleware
