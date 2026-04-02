const mongoose = require('mongoose')

const courseSchema = new mongoose.Schema(
    {
        title: { type: String },
        instructor: { type: String },
        duration: { type: String },
        category: { type: String },
        description: { type: String },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    }
)

module.exports = mongoose.model('Course', courseSchema)