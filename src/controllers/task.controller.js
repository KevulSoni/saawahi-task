const Task = require("../models/task.models");
const mongoose = require('mongoose')
async function createTask(req, res) {
  try {
    const { id, title, completed, userId } = req.body;

    await Task.create({
      id: id,
      title: title,
      completed: completed,
      userId: userId,
    });
    res.status(201).json({
      message: "task created successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating tasks",
      error: error.message,
    });
  }
}

async function fetchTasks(req, res) {
  try {
    const data = await Task.find();
    res.status(200).json({
      message: "tasks fetched successfully",
      data: data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching tasks",
      error: error.message,
    });
  }
}

async function getTasksByUserId(req, res) {
  try {
    const userId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid userId",
      });
    }

    const tasks = await Task.find({ userId }).populate("userId");

    res.status(200).json({
      success: true,
      messag: "task for user fetched successfully",
      data: tasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching user tasks",
      error: error.message,
    });
  }
}

module.exports = { createTask, fetchTasks, getTasksByUserId };
