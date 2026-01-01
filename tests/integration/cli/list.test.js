const fs = require('fs');
const path = require('path');
const os = require('os');
const TaskService = require('../../../src/services/TaskService');
const StorageService = require('../../../src/services/StorageService');

describe('List Command Integration', () => {
  let testFilePath;
  let taskService;

  beforeEach(() => {
    testFilePath = path.join(os.tmpdir(), `test-todo-${Date.now()}.json`);
    const storageService = new StorageService(testFilePath);
    taskService = new TaskService(storageService);
  });

  afterEach(() => {
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  });

  test('should list all tasks correctly', () => {
    // Add some test tasks
    taskService.addTask('First task');
    taskService.addTask('Second task');
    const thirdTask = taskService.addTask('Third task');
    taskService.updateTaskStatus(thirdTask.id, true); // Mark as completed

    // Capture console output by mocking console.log
    const originalLog = console.log;
    let consoleOutput = '';
    console.log = (output) => {
      consoleOutput += output + '\n';
    };

    // Execute the list function
    const { listTasks } = require('../../../src/cli/commands/list');
    listTasks();

    // Restore console.log
    console.log = originalLog;

    // Verify the output contains all tasks
    expect(consoleOutput).toContain('First task');
    expect(consoleOutput).toContain('Second task');
    expect(consoleOutput).toContain('Third task');
    expect(consoleOutput).toContain('[x]'); // Completed task indicator
    expect(consoleOutput).toContain('[ ]'); // Pending task indicators
  });

  test('should show appropriate message when no tasks exist', () => {
    // Capture console output by mocking console.log
    const originalLog = console.log;
    let consoleOutput = '';
    console.log = (output) => {
      consoleOutput += output + '\n';
    };

    // Execute the list function with no tasks
    const { listTasks } = require('../../../src/cli/commands/list');
    listTasks();

    // Restore console.log
    console.log = originalLog;

    // Verify the output contains the "no tasks found" message
    expect(consoleOutput).toContain('No tasks found.');
  });
});