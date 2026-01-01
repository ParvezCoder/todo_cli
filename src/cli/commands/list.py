import sys
import os

# Add the src directory to the path so we can import modules
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', '..'))

from services.TaskService import TaskService


def list_tasks():
    try:
        task_service = TaskService()
        tasks = task_service.get_all_tasks()

        if len(tasks) == 0:
            print('No tasks found.')
            return

        print('\nYour To-Do List:')
        print('================')

        for task in tasks:
            status = '[x]' if task['completed'] else '[ ]'
            print(f"{status} [{task['id']}] {task['description']}")

        print('================\n')
    except Exception as error:
        print(f"Error: {error}", file=sys.stderr)
        exit(1)