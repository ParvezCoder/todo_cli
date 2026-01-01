const TaskService = require('../../services/TaskService');

function completeTask(taskId) {
  try {
    if (!taskId) {
      console.error('Error: Task ID is required. Usage: todo complete <id>');
      process.exit(1);
    }

    const taskService = new TaskService();
    const updatedTask = taskService.updateTaskStatus(taskId, true);

    if (!updatedTask) {
      console.error(`Error: Task with ID ${taskId} not found`);
      process.exit(1);
    }

    console.log(`Success: Task ${taskId} marked as completed`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

module.exports = { completeTask };