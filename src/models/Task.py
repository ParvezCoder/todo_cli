import sys
import os
from datetime import datetime

# Add the src directory to the path so we can import modules
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))

from lib.utils import is_valid_task_id


class Task:
    """
    Task model representing a single to-do item
    """

    def __init__(self, task_id, description, completed=False, created_at=None, updated_at=None):
        """
        Create a new Task
        :param task_id: Unique identifier for the task
        :param description: The text content of the task
        :param completed: Status indicating if the task is completed
        :param created_at: Timestamp when the task was created (ISO string)
        :param updated_at: Timestamp when the task was last modified (ISO string)
        """
        self.id = task_id
        self.description = description
        self.completed = completed
        self.created_at = created_at or datetime.now().isoformat()
        self.updated_at = updated_at or datetime.now().isoformat()

    def validate(self):
        """
        Validate the task properties
        :return: True if valid, false otherwise
        """
        # Check if description is not empty or only whitespace
        if not self.description or not isinstance(self.description, str) or self.description.strip() == '':
            return False

        # Check if completed is a boolean
        if not isinstance(self.completed, bool):
            return False

        # Check if timestamps are valid ISO strings
        try:
            datetime.fromisoformat(self.created_at.replace('Z', '+00:00'))
        except ValueError:
            return False

        try:
            datetime.fromisoformat(self.updated_at.replace('Z', '+00:00'))
        except ValueError:
            return False

        return True

    def update_status(self, completed):
        """
        Update the task's completion status
        :param completed: New completion status
        """
        self.completed = completed
        self.updated_at = datetime.now().isoformat()

    def update_description(self, description):
        """
        Update the task's description
        :param description: New description
        """
        self.description = description
        self.updated_at = datetime.now().isoformat()

    def to_dict(self):
        """
        Get a dictionary representation of the task
        :return: Dictionary with task properties
        """
        return {
            'id': self.id,
            'description': self.description,
            'completed': self.completed,
            'created_at': self.created_at,
            'updated_at': self.updated_at
        }