const fs = require('fs');
const path = require('path');
const os = require('os');
const TaskService = require('../../src/services/TaskService');
const StorageService = require('../../src/services/StorageService');

describe('End-to-End Workflow', () => {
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

  test('should complete full workflow: add, list, complete, incomplete, delete', () => {
    // 1. Add a task
    const task = taskService.addTask('Test task for E2E');
    expect(task).toBeDefined();
    expect(task.id).toBeDefined();
    expect(task.description).toBe('Test task for E2E');
    expect(task.completed).toBe(false);

    // 2. List tasks and verify the added task is there
    const tasks = taskService.getAllTasks();
    expect(tasks).toHaveLength(1);
    expect(tasks[0].description).toBe('Test task for E2E');
    expect(tasks[0].completed).toBe(false);

    // 3. Complete the task
    const completedTask = taskService.updateTaskStatus(task.id, true);
    expect(completedTask).toBeDefined();
    expect(completedTask.completed).toBe(true);

    // 4. Verify task is now completed
    const tasksAfterComplete = taskService.getAllTasks();
    expect(tasksAfterComplete[0].completed).toBe(true);

    // 5. Mark task as incomplete again
    const incompleteTask = taskService.updateTaskStatus(task.id, false);
    expect(incompleteTask).toBeDefined();
    expect(incompleteTask.completed).toBe(false);

    // 6. Verify task is now incomplete
    const tasksAfterIncomplete = taskService.getAllTasks();
    expect(tasksAfterIncomplete[0].completed).toBe(false);

    // 7. Delete the task
    const isDeleted = taskService.deleteTask(task.id);
    expect(isDeleted).toBe(true);

    // 8. Verify task is deleted
    const tasksAfterDelete = taskService.getAllTasks();
    expect(tasksAfterDelete).toHaveLength(0);
  });

  test('should handle multiple tasks correctly', () => {
    // Add multiple tasks
    const task1 = taskService.addTask('First task');
    const task2 = taskService.addTask('Second task');
    const task3 = taskService.addTask('Third task');

    // Verify all tasks exist
    const allTasks = taskService.getAllTasks();
    expect(allTasks).toHaveLength(3);

    // Complete the second task
    const updatedTask2 = taskService.updateTaskStatus(task2.id, true);
    expect(updatedTask2.completed).toBe(true);

    // Verify the state of all tasks
    const tasksAfterUpdate = taskService.getAllTasks();
    const foundTask1 = tasksAfterUpdate.find(t => t.id == task1.id);
    const foundTask2 = tasksAfterUpdate.find(t => t.id == task2.id);
    const foundTask3 = tasksAfterUpdate.find(t => t.id == task3.id);

    expect(foundTask1.completed).toBe(false);
    expect(foundTask2.completed).toBe(true);
    expect(foundTask3.completed).toBe(false);

    // Delete one task
    const isDeleted = taskService.deleteTask(task2.id);
    expect(isDeleted).toBe(true);

    // Verify only 2 tasks remain
    const finalTasks = taskService.getAllTasks();
    expect(finalTasks).toHaveLength(2);
  });
});