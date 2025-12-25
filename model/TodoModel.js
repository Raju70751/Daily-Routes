const mongoose = require("mongoose");

const tradeSchema = new mongoose.Schema(
    {
        pair: {
            type: String,
            required: true,
            trim: true,
        },

        trade_type: {
            type: String,
            enum: ["Long", "Short"],
            required: true,
        },

        rr_ratio: {
            type: String,
            required: true,
        },

        identify_time: {
            type: String,
            required: true,
        },

        entry_timeframe: {
            type: String,
            required: true,
        },

        entry_timing: {
            type: String,
            required: true,
        },

        target: {
            type: String,
            enum: ["Target", "SL", "BE"],
            required: true,
        },

        concept: {
            type: String,
            trim: true,
        },
    },
    {
        timestamps: true, // adds createdAt & updatedAt automatically
    }
);


module.exports = mongoose.model('Trade', tradeSchema)