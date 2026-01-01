/**
 * Task model representing a single to-do item
 */
class Task {
  /**
   * Create a new Task
   * @param {string|number} id - Unique identifier for the task
   * @param {string} description - The text content of the task
   * @param {boolean} completed - Status indicating if the task is completed
   * @param {string} createdAt - Timestamp when the task was created (ISO string)
   * @param {string} updatedAt - Timestamp when the task was last modified (ISO string)
   */
  constructor(id, description, completed = false, createdAt = new Date().toISOString(), updatedAt = new Date().toISOString()) {
    this.id = id;
    this.description = description;
    this.completed = completed;
    this.createdAt = createdAt;
    this.updatedAt = updatedAt;
  }

  /**
   * Validate the task properties
   * @returns {boolean} - True if valid, false otherwise
   */
  validate() {
    // Check if description is not empty or only whitespace
    if (!this.description || typeof this.description !== 'string' || this.description.trim() === '') {
      return false;
    }

    // Check if completed is a boolean
    if (typeof this.completed !== 'boolean') {
      return false;
    }

    // Check if timestamps are valid ISO strings
    if (!this.createdAt || isNaN(Date.parse(this.createdAt))) {
      return false;
    }

    if (!this.updatedAt || isNaN(Date.parse(this.updatedAt))) {
      return false;
    }

    return true;
  }

  /**
   * Update the task's completion status
   * @param {boolean} completed - New completion status
   */
  updateStatus(completed) {
    this.completed = completed;
    this.updatedAt = new Date().toISOString();
  }

  /**
   * Update the task's description
   * @param {string} description - New description
   */
  updateDescription(description) {
    this.description = description;
    this.updatedAt = new Date().toISOString();
  }

  /**
   * Get a plain object representation of the task
   * @returns {Object} - Plain object with task properties
   */
  toObject() {
    return {
      id: this.id,
      description: this.description,
      completed: this.completed,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    };
  }
}

module.exports = Task;