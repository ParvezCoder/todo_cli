import json
import os
from pathlib import Path


class StorageService:
    def __init__(self, file_path=None):
        """
        Initialize the storage service
        :param file_path: Path to the storage file (defaults to ~/.todo.json)
        """
        # Use default file path in user's home directory if not provided
        self.file_path = file_path or os.path.join(Path.home(), '.todo.json')
        self.ensure_file_exists()

    def ensure_file_exists(self):
        """
        Ensure the storage file exists, create with empty tasks array if it doesn't
        """
        if not os.path.exists(self.file_path):
            self.write_data({'tasks': []})

    def read_data(self):
        """
        Read data from the storage file
        :return: The parsed data from the file
        """
        try:
            with open(self.file_path, 'r', encoding='utf-8') as file:
                data = file.read()
                return json.loads(data)
        except json.JSONDecodeError:
            # If file is corrupted, return empty structure
            print(f"Error: Storage file is corrupted at {self.file_path}. Resetting with empty task list.")
            self.write_data({'tasks': []})
            return {'tasks': []}
        except FileNotFoundError:
            # If file doesn't exist, return empty structure
            return {'tasks': []}
        except Exception as error:
            raise error

    def write_data(self, data):
        """
        Write data to the storage file
        :param data: The data to write to the file
        """
        try:
            # Ensure the directory exists
            directory = os.path.dirname(self.file_path)
            if not os.path.exists(directory):
                os.makedirs(directory, exist_ok=True)

            with open(self.file_path, 'w', encoding='utf-8') as file:
                json.dump(data, file, indent=2)
        except Exception as error:
            raise Exception(f"Failed to write to storage file: {str(error)}")

    def get_tasks(self):
        """
        Get all tasks from storage
        :return: List of task objects
        """
        data = self.read_data()
        return data.get('tasks', [])

    def save_tasks(self, tasks):
        """
        Save tasks to storage
        :param tasks: List of task objects to save
        """
        self.write_data({'tasks': tasks})

    def get_file_path(self):
        """
        Get the file path for the storage file
        :return: The file path
        """
        return self.file_path