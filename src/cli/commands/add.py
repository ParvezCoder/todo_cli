import sys
import os

# Add the src directory to the path so we can import modules
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..'))

from services.TaskService import TaskService


def add_task(description):
    try:
        task_service = TaskService()
        new_task = task_service.add_task(description)
        print(f"Success: Task added with ID {new_task['id']}")
    except Exception as error:
        print(f"Error: {error}", file=sys.stderr)
        exit(1)