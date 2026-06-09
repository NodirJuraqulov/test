const { Router } = require('express')
const { getAll, getOne, create, update, remove } = require('../controllers/product.controller')
const authMiddleware = require('../middlewares/auth.middleware')

const router = Router()

router.get('/', getAll)
router.get('/:id', getOne)
router.post('/', authMiddleware, create)
router.put('/:id', authMiddleware, update)
router.delete('/:id', authMiddleware, remove)

module.exports = router
