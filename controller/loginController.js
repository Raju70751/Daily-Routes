const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const User = require('../model/UserModel')

const regestration = async (req, res) => {
    try {
        const { name, email, password } = req.body

        const hashed_password = await bcrypt.hash(password, 10)

        const newUser = new User({
            name,
            email,
            password: hashed_password
        })

        await newUser.save()

        res.status(201).json({
            message: 'Registration successful',
            user: { id: newUser._id, name: newUser.name }
        })
        console.log('registered successfully')
    } catch (e) {
        res.status(401).json({ message: e.message })
    }
}

const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const is_registered_user = await User.findOne({ email })
        if (!is_registered_user) {

            return res.status(401).json({ message: 'invalid email or password' })

        }
        const password_check = await bcrypt.compare(password, is_registered_user.password)

        if (!password_check) {
            return res.status(401).json({
                message: 'invalid email or password'
            })
        }

        const jwt_token = jwt.sign(
            { id: is_registered_user._id },
            process.env.SECRET_KEY,
            { expiresIn: '15m' })

        res.status(201).json({ jwt_token })
    } catch (e) {
        res.status(401).json({ message: e.message })
    }
}

module.exports = { login, regestration }