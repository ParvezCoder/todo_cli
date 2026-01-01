#!/usr/bin/env node

const { Command } = require('commander');
const { addTask } = require('./commands/add');
const { listTasks } = require('./commands/list');
const { completeTask } = require('./commands/complete');
const { incompleteTask } = require('./commands/incomplete');
const { deleteTask } = require('./commands/delete');

const program = new Command();

program
  .name('todo')
  .description('CLI-based To-Do List application')
  .version('1.0.0');

program
  .command('add')
  .description('Add a new task')
  .argument('<description>', 'Task description')
  .action((description) => {
    addTask(description);
  });

program
  .command('list')
  .description('List all tasks')
  .action(() => {
    listTasks();
  });

program
  .command('complete')
  .alias('done')
  .description('Mark a task as completed')
  .argument('<id>', 'Task ID')
  .action((id) => {
    completeTask(id);
  });

program
  .command('incomplete')
  .alias('undo')
  .description('Mark a completed task as incomplete')
  .argument('<id>', 'Task ID')
  .action((id) => {
    incompleteTask(id);
  });

program
  .command('delete')
  .alias('remove')
  .description('Delete a task by ID')
  .argument('<id>', 'Task ID')
  .action((id) => {
    deleteTask(id);
  });

// Add help command
program
  .helpOption('-h, --help', 'Show help for the todo CLI')
  .addHelpCommand()
  .parse();