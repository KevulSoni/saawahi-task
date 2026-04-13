const express = require('express');
const taskController = require('../controllers/task.controller')
const router = express.Router();

router.post('/tasks', taskController.createTask )
router.get('/tasks', taskController.fetchTasks)
router.get('/users/:id/tasks', taskController.getTasksByUserId)

module.exports = router;