const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./task');
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());

const mongoURI = 'mongodb+srv://redowanhoque1_db_user:FtGyjKDYZwawifNg@cluster0.0cecv8m.mongodb.net/todo1?retryWrites=true&w=majority';

mongoose.connect(mongoURI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));  


// Routes
// 1. GET all tasks
app.get('/', async (req, res) => {
  try {
    res.send("Welcome to the ToDo API");
  } catch (error) {
    console.error("🔥 DETAILED ERROR:", error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 }); // Newest first
    res.json(tasks);
  } catch (error) {
    console.error("🔥 DETAILED ERROR:", error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// 2. CREATE a task
app.post('/tasks', async (req, res) => {
  try {
    if (!req.body.title) {
      return res.status(400).json({ error: 'Title is required' });
    }
    const newTask = await Task.create({ title: req.body.title });
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// 3. UPDATE a task (Toggle complete)
app.patch('/tasks/:id', async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body, // Takes whatever fields you send (e.g., isCompleted)
      { new: true } // Return the updated document
    );
    
    if (!updatedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    res.json(updatedTask);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// 4. DELETE a task
app.delete('/tasks/:id', async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    
    if (!deletedTask) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.json({ message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
