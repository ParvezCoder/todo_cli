const fs = require('fs');
const path = require('path');
const os = require('os');

class StorageService {
  constructor(filePath = null) {
    // Use default file path in user's home directory if not provided
    this.filePath = filePath || path.join(os.homedir(), '.todo.json');
    this.ensureFileExists();
  }

  /**
   * Ensure the storage file exists, create with empty tasks array if it doesn't
   */
  ensureFileExists() {
    if (!fs.existsSync(this.filePath)) {
      this.writeData({ tasks: [] });
    }
  }

  /**
   * Read data from the storage file
   * @returns {Object} - The parsed data from the file
   */
  readData() {
    try {
      const data = fs.readFileSync(this.filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      // If file is corrupted or doesn't exist, return empty structure
      if (error instanceof SyntaxError) {
        console.error(`Error: Storage file is corrupted at ${this.filePath}. Resetting with empty task list.`);
        this.writeData({ tasks: [] });
        return { tasks: [] };
      }
      throw error;
    }
  }

  /**
   * Write data to the storage file
   * @param {Object} data - The data to write to the file
   */
  writeData(data) {
    try {
      // Ensure the directory exists
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }

      fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
    } catch (error) {
      throw new Error(`Failed to write to storage file: ${error.message}`);
    }
  }

  /**
   * Get all tasks from storage
   * @returns {Array} - Array of task objects
   */
  getTasks() {
    const data = this.readData();
    return Array.isArray(data.tasks) ? data.tasks : [];
  }

  /**
   * Save tasks to storage
   * @param {Array} tasks - Array of task objects to save
   */
  saveTasks(tasks) {
    this.writeData({ tasks });
  }

  /**
   * Get the file path for the storage file
   * @returns {string} - The file path
   */
  getFilePath() {
    return this.filePath;
  }
}

module.exports = StorageService;