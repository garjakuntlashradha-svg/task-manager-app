const express = require("express");
const router = express.Router();

const Task = require("../models/Task");
const auth = require("../middleware/auth");


// ================= GET TASKS =================
router.get("/", auth, async (req, res) => {
  try {
    const tasks = await Task.find({
      user: req.user.id,
    }).sort({
      createdAt: -1,
    });

    res.json(tasks);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});


// ================= ADD TASK =================
router.post("/", auth, async (req, res) => {
  try {
    const newTask = new Task({
      title: req.body.title,
      completed: false,
      user: req.user.id,
    });

    const savedTask = await newTask.save();

    res.json(savedTask);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
});


// ================= COMPLETE / UNDO =================
router.put("/:id", auth, async (req, res) => {
  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    task.completed = req.body.completed;

    await task.save();

    res.json(task);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
});


// ================= DELETE TASK =================
router.delete("/:id", auth, async (req, res) => {
  try {

    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found",
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    res.json({
      message: "Task deleted",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
});

module.exports = router;