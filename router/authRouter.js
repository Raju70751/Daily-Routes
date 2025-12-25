const express = require('express')
const { login, regestration } = require('../controller/loginController')
const { addTodo, readTodo } = require('../controller/todoController')
const router = express.Router()

router.post('/register', regestration)
router.post('/login', login)


module.exports = router