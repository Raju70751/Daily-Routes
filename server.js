const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()


const app = express()
app.use(express.json())
app.use(cors())

const port = process.env.PORT || 4001

const connectionDB = async () => {
    try {
        await mongoose.connect(process.env.MONGOOSE_URI)
        console.log('MongoDb Are Connected')
    } catch (e) {
        console.log('mongo connection failed', e.message)
    }
}

connectionDB()

app.use('/', require('./router/tradesRouter'))
app.use('/', require('./router/authRouter'))

app.listen(port, () => {
    console.log('server running at http://localhost:4001')
})