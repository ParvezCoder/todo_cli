import sys
import os

# Add the src directory to the path so we can import modules
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..'))

from services.TaskService import TaskService


def incomplete_task(task_id):
    try:
        task_service = TaskService()
        result = task_service.update_task_status(task_id, False)

        if result is None:
            print(f"Error: Task with ID {task_id} not found")
            exit(1)
        else:
            print(f"Success: Task {task_id} marked as incomplete")
    except Exception as error:
        print(f"Error: {error}", file=sys.stderr)
        exit(1)