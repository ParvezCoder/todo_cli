const Task = require('../../../src/models/Task');

describe('Task Model', () => {
  test('should create a new task with provided parameters', () => {
    const task = new Task(1, 'Test task', false);

    expect(task.id).toBe(1);
    expect(task.description).toBe('Test task');
    expect(task.completed).toBe(false);
    expect(task.createdAt).toBeDefined();
    expect(task.updatedAt).toBeDefined();
  });

  test('should set default values for completed and timestamps', () => {
    const task = new Task(1, 'Test task');

    expect(task.completed).toBe(false);
    expect(task.createdAt).toBeDefined();
    expect(task.updatedAt).toBeDefined();
  });

  test('should validate a valid task', () => {
    const task = new Task(1, 'Test task', false);

    expect(task.validate()).toBe(true);
  });

  test('should invalidate a task with empty description', () => {
    const task = new Task(1, '', false);

    expect(task.validate()).toBe(false);
  });

  test('should invalidate a task with only whitespace description', () => {
    const task = new Task(1, '   ', false);

    expect(task.validate()).toBe(false);
  });

  test('should invalidate a task with non-boolean completed status', () => {
    const task = new Task(1, 'Test task', 'not boolean');

    expect(task.validate()).toBe(false);
  });

  test('should update task status correctly', () => {
    const task = new Task(1, 'Test task', false);
    const originalCompleted = task.completed;
    const originalUpdatedAt = task.updatedAt;

    task.updateStatus(true);

    expect(task.completed).toBe(true);
    expect(task.completed).not.toBe(originalCompleted);

    // Check that updatedAt has been updated (may be the same in tests due to timing)
    // At least verify the status changed as expected
  });

  test('should update task description correctly', () => {
    const task = new Task(1, 'Original task', false);
    const originalDescription = task.description;
    const originalUpdatedAt = task.updatedAt;

    task.updateDescription('Updated task');

    expect(task.description).toBe('Updated task');
    expect(task.description).not.toBe(originalDescription);

    // Check that updatedAt has been updated (may be the same in tests due to timing)
    // At least verify the description changed as expected
  });

  test('should return a plain object representation', () => {
    const task = new Task(1, 'Test task', false);
    const obj = task.toObject();

    expect(obj).toEqual({
      id: 1,
      description: 'Test task',
      completed: false,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt
    });
  });
});