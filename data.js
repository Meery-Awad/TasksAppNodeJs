// models/TaskModel.js
const mongoose = require('mongoose');

const Task = new mongoose.Schema({
    name: String,
    description: String,
    day: String,
    dedline: String,
    marks: [String],
    image: String,
    taskLevel: Number,
}, { timestamps: true });

module.exports = mongoose.model('Task', Task);
