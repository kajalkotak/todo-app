//

const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

/* GET all tasks */
router.get("/", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

/* ADD task */
router.post("/", async (req, res) => {
  const newTask = new Task({
    text: req.body.text,
  });

  await newTask.save();
  const tasks = await Task.find();
  res.json(tasks);
});

/* DELETE task */
router.delete("/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  const tasks = await Task.find();
  res.json(tasks);
});

/* TOGGLE completed */
router.put("/:id", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.completed = !task.completed;
  await task.save();

  const tasks = await Task.find();
  res.json(tasks);
});

module.exports = router;
