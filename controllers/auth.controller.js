const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/user.model')
const ApiError = require('../utils/api-error')

const register = async (req, res, next) => {
    try {
        const { name, email, password } = req.body

        const existingUser = await User.findOne({ email })
        if (existingUser) throw ApiError.BadRequest("Bu email allaqachon ro'yxatdan o'tgan!")

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({ name, email, password: hashedPassword })

        res.status(201).json({
            message: "Muvaffaqiyatli ro'yxatdan o'tdingiz!",
            user: { id: user._id, name: user.name, email: user.email },
        })
    } catch (error) {
        next(error)
    }
}

const login = async (req, res, next) => {
    try {
        const { email, password } = req.body

        const user = await User.findOne({ email })
        if (!user) throw ApiError.NotFound("Foydalanuvchi topilmadi!")

        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch) throw ApiError.BadRequest("Parol noto'g'ri!")

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' })

        res.json({
            message: "Muvaffaqiyatli kirdingiz!",
            token,
            user: { id: user._id, name: user.name, email: user.email },
        })
    } catch (error) {
        next(error)
    }
}

const logout = (req, res) => {
    res.json({ message: "Muvaffaqiyatli chiqdingiz!" })
}

const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.userId).select('-password')
        if (!user) throw ApiError.NotFound("Foydalanuvchi topilmadi!")

        res.json({ user })
    } catch (error) {
        next(error)
    }
}

module.exports = { register, login, logout, getProfile }
