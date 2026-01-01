const fs = require('fs');
const path = require('path');
const os = require('os');
const StorageService = require('../../../src/services/StorageService');

describe('StorageService', () => {
  let storageService;
  let testFilePath;

  beforeEach(() => {
    testFilePath = path.join(os.tmpdir(), `test-todo-${Date.now()}.json`);
    storageService = new StorageService(testFilePath);
  });

  afterEach(() => {
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  });

  test('should initialize with an empty task list if file does not exist', () => {
    expect(storageService.getTasks()).toEqual([]);
  });

  test('should create file with empty tasks array if it does not exist', () => {
    expect(fs.existsSync(testFilePath)).toBe(true);

    const data = JSON.parse(fs.readFileSync(testFilePath, 'utf8'));
    expect(data).toEqual({ tasks: [] });
  });

  test('should save and retrieve tasks correctly', () => {
    const tasks = [
      { id: 1, description: 'Test task 1', completed: false, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
      { id: 2, description: 'Test task 2', completed: true, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ];

    storageService.saveTasks(tasks);
    const retrievedTasks = storageService.getTasks();

    expect(retrievedTasks).toEqual(tasks);
  });

  test('should handle corrupted files by resetting to empty task list', () => {
    // Write corrupted data to the file
    fs.writeFileSync(testFilePath, 'invalid json content');

    // Create a new storage service which should handle the corrupted file
    const corruptedStorage = new StorageService(testFilePath);

    // Should return empty tasks array
    expect(corruptedStorage.getTasks()).toEqual([]);
  });

  test('should return the correct file path', () => {
    expect(storageService.getFilePath()).toBe(testFilePath);
  });
});