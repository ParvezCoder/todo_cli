const TaskService = require('../../services/TaskService');

function deleteTask(taskId) {
  try {
    if (!taskId) {
      console.error('Error: Task ID is required. Usage: todo delete <id>');
      process.exit(1);
    }

    const taskService = new TaskService();
    const deleted = taskService.deleteTask(taskId);

    if (!deleted) {
      console.error(`Error: Task with ID ${taskId} not found`);
      process.exit(1);
    }

    console.log(`Success: Task ${taskId} deleted`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

module.exports = { deleteTask };