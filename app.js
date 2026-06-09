require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const cookieParser = require('cookie-parser')

const app = express()

app.use(cors())
app.use(express.json())
app.use(cookieParser())

const errorMiddleware = require('./middlewares/error.middleware')
const authRouter = require('./routes/auth.router')
const productRouter = require('./routes/product.router')

app.use('/api/auth', authRouter)
app.use('/api/products', productRouter)

app.use(errorMiddleware)

const PORT = process.env.PORT || 8080

const bootstrap = async () => {
    try {
        await mongoose.connect(process.env.DB_URL)
        console.log('MongoDB ulandi! ✅')
        app.listen(PORT, () => console.log(`Server ishlamoqda: http://localhost:${PORT}`))
    } catch (error) {
        console.log(`Xatolik: ${error}`)
    }
}

bootstrap()