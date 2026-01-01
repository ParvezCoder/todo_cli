const TaskService = require('../../services/TaskService');

function listTasks() {
  try {
    const taskService = new TaskService();
    const tasks = taskService.getAllTasks();

    if (tasks.length === 0) {
      console.log('No tasks found.');
      return;
    }

    console.log('\nYour To-Do List:');
    console.log('================');

    tasks.forEach(task => {
      const status = task.completed ? '[x]' : '[ ]';
      console.log(`${status} [${task.id}] ${task.description}`);
    });

    console.log('================\n');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

module.exports = { listTasks };