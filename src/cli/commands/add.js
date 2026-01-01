const TaskService = require('../../services/TaskService');

function addTask(description) {
  try {
    const taskService = new TaskService();
    const newTask = taskService.addTask(description);
    console.log(`Success: Task added with ID ${newTask.id}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

module.exports = { addTask };