import sys
import os
from datetime import datetime

# Add the src directory to the path so we can import modules
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from models.Task import Task
from .StorageService import StorageService


class TaskService:
    def __init__(self, storage_service=None):
        self.storage = storage_service or StorageService()

    def get_all_tasks(self):
        """
        Get all tasks
        :return: List of task objects
        """
        return self.storage.get_tasks()

    def add_task(self, description):
        """
        Add a new task
        :param description: The task description
        :return: The created task object
        """
        if not description or not isinstance(description, str) or description.strip() == '':
            raise Exception('Task description cannot be empty')

        tasks = self.storage.get_tasks()

        # Generate a unique ID (using timestamp + random number to avoid collisions)
        import random
        new_id = None
        while True:
            new_id = int(datetime.now().timestamp() * 1000) + random.randint(0, 999)
            # Check if ID already exists
            if not any(task['id'] == new_id for task in tasks):
                break

        new_task = Task(new_id, description.strip())

        if not new_task.validate():
            raise Exception('Invalid task data')

        task_dict = new_task.to_dict()
        tasks.append(task_dict)
        self.storage.save_tasks(tasks)

        return task_dict

    def update_task_status(self, task_id, completed):
        """
        Update a task's status
        :param task_id: The ID of the task to update
        :param completed: The new completion status
        :return: The updated task object or None if not found
        """
        tasks = self.storage.get_tasks()
        task_index = None
        for i, task in enumerate(tasks):
            if str(task['id']) == str(task_id):
                task_index = i
                break

        if task_index is None:
            return None

        # Update the task
        task = tasks[task_index]
        task['completed'] = completed
        task['updated_at'] = datetime.now().isoformat()

        self.storage.save_tasks(tasks)
        return task

    def delete_task(self, task_id):
        """
        Delete a task by ID
        :param task_id: The ID of the task to delete
        :return: True if the task was deleted, false if not found
        """
        tasks = self.storage.get_tasks()
        initial_length = len(tasks)

        filtered_tasks = [task for task in tasks if str(task['id']) != str(task_id)]

        if len(filtered_tasks) == initial_length:
            # No task was removed
            return False

        self.storage.save_tasks(filtered_tasks)
        return True

    def get_task_by_id(self, task_id):
        """
        Get a task by ID
        :param task_id: The ID of the task to retrieve
        :return: The task object or None if not found
        """
        tasks = self.storage.get_tasks()
        for task in tasks:
            if str(task['id']) == str(task_id):
                return task
        return None

    def get_storage_service(self):
        """
        Get the storage service instance
        :return: The storage service instance
        """
        return self.storage