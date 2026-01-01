const TaskService = require('../../../src/services/TaskService');
const StorageService = require('../../../src/services/StorageService');

describe('TaskService', () => {
  let taskService;
  let storageService;
  let testFilePath;

  beforeEach(() => {
    testFilePath = `/tmp/test-todo-${Date.now()}.json`;
    storageService = new StorageService(testFilePath);
    taskService = new TaskService(storageService);
  });

  afterEach(() => {
    // Clean up test file if it exists
    try {
      require('fs').unlinkSync(testFilePath);
    } catch (e) {
      // File might not exist, that's okay
    }
  });

  test('should add a new task', () => {
    const task = taskService.addTask('Test task');

    expect(task).toBeDefined();
    expect(task.id).toBeDefined();
    expect(task.description).toBe('Test task');
    expect(task.completed).toBe(false);
    expect(task.createdAt).toBeDefined();
    expect(task.updatedAt).toBeDefined();

    const allTasks = taskService.getAllTasks();
    expect(allTasks).toHaveLength(1);
    expect(allTasks[0]).toEqual(task);
  });

  test('should throw an error for empty task description', () => {
    expect(() => {
      taskService.addTask('');
    }).toThrow('Task description cannot be empty');

    expect(() => {
      taskService.addTask('   ');
    }).toThrow('Task description cannot be empty');

    expect(() => {
      taskService.addTask();
    }).toThrow('Task description cannot be empty');
  });

  test('should get all tasks', () => {
    taskService.addTask('Task 1');
    taskService.addTask('Task 2');

    const tasks = taskService.getAllTasks();

    expect(tasks).toHaveLength(2);
    expect(tasks[0].description).toBe('Task 1');
    expect(tasks[1].description).toBe('Task 2');
  });

  test('should update task status to completed', () => {
    const task = taskService.addTask('Test task');
    const updatedTask = taskService.updateTaskStatus(task.id, true);

    expect(updatedTask).toBeDefined();
    expect(updatedTask.completed).toBe(true);
  });

  test('should update task status to incomplete', () => {
    const task = taskService.addTask('Test task');
    const updatedTask = taskService.updateTaskStatus(task.id, true);
    const updatedTaskAgain = taskService.updateTaskStatus(updatedTask.id, false);

    expect(updatedTaskAgain).toBeDefined();
    expect(updatedTaskAgain.completed).toBe(false);
  });

  test('should return null when updating non-existent task', () => {
    const result = taskService.updateTaskStatus(999, true);

    expect(result).toBeNull();
  });

  test('should delete a task', () => {
    const task = taskService.addTask('Test task');
    const isDeleted = taskService.deleteTask(task.id);

    expect(isDeleted).toBe(true);
    const tasks = taskService.getAllTasks();
    expect(tasks).toHaveLength(0);
  });

  test('should return false when deleting non-existent task', () => {
    const isDeleted = taskService.deleteTask(999);

    expect(isDeleted).toBe(false);
  });

  test('should get a task by ID', () => {
    const task = taskService.addTask('Test task');
    const retrievedTask = taskService.getTaskById(task.id);

    expect(retrievedTask).toEqual(task);
  });

  test('should return null when getting non-existent task', () => {
    const retrievedTask = taskService.getTaskById(999);

    expect(retrievedTask).toBeNull();
  });
});