const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');
const TaskService = require('../../../src/services/TaskService');
const StorageService = require('../../../src/services/StorageService');

describe('Add Command Integration', () => {
  let testFilePath;
  let storageService;

  beforeEach(() => {
    testFilePath = path.join(os.tmpdir(), `test-todo-${Date.now()}.json`);
    storageService = new StorageService(testFilePath);
  });

  afterEach(() => {
    if (fs.existsSync(testFilePath)) {
      fs.unlinkSync(testFilePath);
    }
  });

  test('should add a task via CLI and persist to storage', () => {
    // Create a test script to simulate the CLI command
    const scriptPath = path.join(os.tmpdir(), 'test_cli.js');
    const scriptContent = `
      const TaskService = require('../../../src/services/TaskService');
      const StorageService = require('../../../src/services/StorageService');

      const storage = new StorageService('${testFilePath}');
      const taskService = new TaskService(storage);

      const task = taskService.addTask('Test task from integration test');
      console.log('Success: Task added with ID ' + task.id);
    `;

    fs.writeFileSync(scriptPath, scriptContent);

    const result = spawnSync('node', [scriptPath], { stdio: 'pipe' });
    const output = result.stdout.toString();

    expect(output).toContain('Success: Task added with ID');

    // Verify the task was actually saved to the file
    const savedData = JSON.parse(fs.readFileSync(testFilePath, 'utf8'));
    expect(savedData.tasks).toHaveLength(1);
    expect(savedData.tasks[0].description).toBe('Test task from integration test');

    // Clean up the test script
    fs.unlinkSync(scriptPath);
  });
});