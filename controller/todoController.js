const Trade = require('../model/TodoModel')

const addTodo = async (req, res) => {
    try {
        const { pair, trade_type, rr_ratio, identify_time, entry_timeframe, entry_timing, target, concept } = req.body
        const newTodo = await Trade.create({
            pair,
            trade_type,
            rr_ratio,
            identify_time,
            entry_timeframe,
            entry_timing,
            target,
            concept
        })

        res.status(201).json({ message: 'saved successfully', trade: newTodo })
        console.log('added successfully')
    } catch (e) {
        res.status(401).json({ message: e.message })
    }
}

const readTodo = async (req, res) => {
    try {
        const response = await Trade.find().sort({ createdAt: -1 })
        res.status(201).json({ response })
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
}




module.exports = { addTodo, readTodo }