const express = require('express')
const { addTodo, readTodo } = require('../controller/todoController')
const router = express.Router()

router.post('/add', addTodo)
router.get('/', readTodo)



module.exports = router