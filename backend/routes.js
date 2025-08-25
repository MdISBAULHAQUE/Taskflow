// File: routes.js
// --- Express API Routes ---

const express = require("express");
const Task = require("./Task"); // Import the Task model
const router = express.Router();

// GET all tasks
// Example: GET http://localhost:5000/api/tasks
router.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE a new task
// Example: POST http://localhost:5000/api/tasks
router.post("/tasks", async (req, res) => {
  console.log("asdu", req.body);
  const task = new Task({
    title: req.body.title,
    description: req.body.description,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    status: req.body.status,
  });

  try {
    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// GET a single task by ID
// Example: GET http://localhost:5000/api/tasks/your_task_id
router.get("/tasks/:id", getTask, (req, res) => {
  res.json(res.locals.task);
});

// UPDATE a task by ID
// Example: PATCH http://localhost:5000/api/tasks/your_task_id
router.patch("/tasks/:id", getTask, async (req, res) => {
  if (req.body.title != null) {
    res.locals.task.title = req.body.title;
  }
  if (req.body.description != null) {
    res.locals.task.description = req.body.description;
  }
  if (req.body.dueDate != null) {
    res.locals.task.dueDate = req.body.dueDate;
  }
  if (req.body.priority != null) {
    res.locals.task.priority = req.body.priority;
  }
  if (req.body.status != null) {
    res.locals.task.status = req.body.status;
  }

  try {
    const updatedTask = await res.locals.task.save();
    res.json(updatedTask);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a task by ID
// Example: DELETE http://localhost:5000/api/tasks/your_task_id
router.delete("/tasks/:id", getTask, async (req, res) => {
  try {
    await res.locals.task.deleteOne();
    res.json({ message: "Deleted Task" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware function to get task object by ID
async function getTask(req, res, next) {
  let task;
  try {
    task = await Task.findById(req.params.id);
    if (task == null) {
      return res.status(404).json({ message: "Cannot find task" });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
  res.locals.task = task;
  next();
}

module.exports = router;
