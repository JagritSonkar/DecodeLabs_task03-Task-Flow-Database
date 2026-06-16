const express = require('express');
const router = express.Router();
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require('../controllers/taskController');

// Route to get all tasks and create a new task
router.route('/').get(getAllTasks).post(createTask);

// Route to get, update, and delete a task by ID
router.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;
