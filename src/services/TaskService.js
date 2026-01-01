const Task = require('../models/Task');
const StorageService = require('./StorageService');

class TaskService {
  constructor(storageService = null) {
    this.storage = storageService || new StorageService();
  }

  /**
   * Get all tasks
   * @returns {Array} - Array of task objects
   */
  getAllTasks() {
    return this.storage.getTasks();
  }

  /**
   * Add a new task
   * @param {string} description - The task description
   * @returns {Object} - The created task object
   */
  addTask(description) {
    if (!description || typeof description !== 'string' || description.trim() === '') {
      throw new Error('Task description cannot be empty');
    }

    const tasks = this.storage.getTasks();

    // Generate a unique ID (using timestamp + random number to avoid collisions)
    let newId;
    do {
      newId = Date.now() + Math.floor(Math.random() * 1000);
    } while (tasks.some(task => task.id == newId));

    const newTask = new Task(newId, description.trim());

    if (!newTask.validate()) {
      throw new Error('Invalid task data');
    }

    tasks.push(newTask.toObject());
    this.storage.saveTasks(tasks);

    return newTask.toObject();
  }

  /**
   * Update a task's status
   * @param {number|string} taskId - The ID of the task to update
   * @param {boolean} completed - The new completion status
   * @returns {Object|null} - The updated task object or null if not found
   */
  updateTaskStatus(taskId, completed) {
    const tasks = this.storage.getTasks();
    const taskIndex = tasks.findIndex(task => task.id == taskId);

    if (taskIndex === -1) {
      return null;
    }

    // Update the task
    const task = tasks[taskIndex];
    task.completed = completed;
    task.updatedAt = new Date().toISOString();

    this.storage.saveTasks(tasks);
    return task;
  }

  /**
   * Delete a task by ID
   * @param {number|string} taskId - The ID of the task to delete
   * @returns {boolean} - True if the task was deleted, false if not found
   */
  deleteTask(taskId) {
    const tasks = this.storage.getTasks();
    const initialLength = tasks.length;

    const filteredTasks = tasks.filter(task => task.id != taskId);

    if (filteredTasks.length === initialLength) {
      // No task was removed
      return false;
    }

    this.storage.saveTasks(filteredTasks);
    return true;
  }

  /**
   * Get a task by ID
   * @param {number|string} taskId - The ID of the task to retrieve
   * @returns {Object|null} - The task object or null if not found
   */
  getTaskById(taskId) {
    const tasks = this.storage.getTasks();
    return tasks.find(task => task.id == taskId) || null;
  }

  /**
   * Get the storage service instance
   * @returns {StorageService} - The storage service instance
   */
  getStorageService() {
    return this.storage;
  }
}

module.exports = TaskService;