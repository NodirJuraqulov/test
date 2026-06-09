const Product = require('../models/product.model')
const ApiError = require('../utils/api-error')

const getAll = async (req, res, next) => {
    try {
        const products = await Product.find()
        res.json({ products })
    } catch (error) {
        next(error)
    }
}

const getOne = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id)
        if (!product) throw ApiError.NotFound("Mahsulot topilmadi!")
        res.json({ product })
    } catch (error) {
        next(error)
    }
}

const create = async (req, res, next) => {
    try {
        const { name, description, price, stock } = req.body
        const product = await Product.create({ name, description, price, stock })
        res.status(201).json({ message: "Mahsulot yaratildi!", product })
    } catch (error) {
        next(error)
    }
}

const update = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
        if (!product) throw ApiError.NotFound("Mahsulot topilmadi!")
        res.json({ message: "Mahsulot yangilandi!", product })
    } catch (error) {
        next(error)
    }
}

const remove = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id)
        if (!product) throw ApiError.NotFound("Mahsulot topilmadi!")
        res.json({ message: "Mahsulot o'chirildi!" })
    } catch (error) {
        next(error)
    }
}

module.exports = { getAll, getOne, create, update, remove }
