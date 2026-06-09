const { Router } = require('express')
const { register, login, logout, getProfile } = require('../controllers/auth.controller')
const authMiddleware = require('../middlewares/auth.middleware')

const router = Router()

router.post('/register', register)
router.post('/login', login)
router.get('/profile', authMiddleware, getProfile)
router.post('/logout', authMiddleware, logout)

module.exports = router
