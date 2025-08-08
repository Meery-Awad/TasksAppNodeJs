const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./data');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb+srv://meeryawad19:tasks12345@tasks.rkujml0.mongodb.net/?retryWrites=true&w=majority&appName=tasks')
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection failed", err));

// --------------------------- < GET > ---------------------------
app.get('/', (req, res) => {
    res.send('Welcome to the API!');
});

app.get('/Tasks', async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json({ data: tasks });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch tasks' });
    }
});
// --------------------------- </GET> ---------------------------


// --------------------------- < POST > ---------------------------
app.post('/Tasks', async (req, res) => {
    try {
        const taskData = req.body.data;
        const newTask = new Task(taskData);
        await newTask.save();

        res.status(201).json({ message: 'Task saved successfully', task: newTask });
    } catch (error) {
        console.error('Error saving task:', error);
        res.status(500).json({ error: 'Failed to save task' });
    }
});
// --------------------------- </POST> ---------------------------


// --------------------------- < PUT > ---------------------------
app.put('/Tasks/:id', async (req, res) => {
    try {
        const taskId = req.params.id;
        const updatedData = req.body.data;

        const updatedTask = await Task.findByIdAndUpdate(taskId, updatedData, { new: true });

        if (!updatedTask) {
            return res.status(404).json({ error: 'Task not found' });
        }

        res.status(200).json({ message: 'Task updated successfully', task: updatedTask });
    } catch (error) {
        console.error('Error updating task:', error);
        res.status(500).json({ error: 'Failed to update task' });
    }
});
// --------------------------- </PUT> ---------------------------


// --------------------------- < DELETE > ---------------------------
app.delete('/Tasks/:id', async (req, res) => {
    try {
        const taskId = req.params.id;

        const deletedTask = await Task.findByIdAndDelete(taskId);

        if (!deletedTask) {
            return res.status(404).json({ error: 'Task not found' });
        }

        res.status(200).json({ message: 'Task deleted successfully', task: deletedTask });
    } catch (error) {
        console.error('Error deleting task:', error);
        res.status(500).json({ error: 'Failed to delete task' });
    }
});
// --------------------------- </DELETE> ---------------------------


// --------------------------- < Fallback Route > ---------------------------
app.use((req, res) => {
    res.status(404).send('Route not found');
});
// --------------------------- </Fallback Route> ---------------------------


// --------------------------- < Run Server > ---------------------------
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
