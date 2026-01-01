#!/usr/bin/env python3

import argparse
import sys
import os

# Add the src directory to the path so we can import modules
sys.path.insert(0, os.path.join(os.path.dirname(__file__)))

from commands.add import add_task
from commands.list import list_tasks
from commands.complete import complete_task
from commands.incomplete import incomplete_task
from commands.delete import delete_task


def main():
    parser = argparse.ArgumentParser(
        prog='todo',
        description='CLI-based To-Do List application',
        add_help=True
    )
    parser.add_argument('--version', action='version', version='1.0.0')

    subparsers = parser.add_subparsers(dest='command', help='Available commands')

    # Add command
    add_parser = subparsers.add_parser('add', aliases=['a'], help='Add a new task')
    add_parser.add_argument('description', nargs='+', help='Task description')
    add_parser.set_defaults(func=lambda args: add_task(' '.join(args.description)))

    # List command
    list_parser = subparsers.add_parser('list', aliases=['ls'], help='List all tasks')
    list_parser.set_defaults(func=lambda args: list_tasks())

    # Complete command
    complete_parser = subparsers.add_parser('complete', aliases=['done'], help='Mark a task as completed')
    complete_parser.add_argument('id', help='Task ID')
    complete_parser.set_defaults(func=lambda args: complete_task(args.id))

    # Incomplete command
    incomplete_parser = subparsers.add_parser('incomplete', aliases=['undo'], help='Mark a completed task as incomplete')
    incomplete_parser.add_argument('id', help='Task ID')
    incomplete_parser.set_defaults(func=lambda args: incomplete_task(args.id))

    # Delete command
    delete_parser = subparsers.add_parser('delete', aliases=['remove'], help='Delete a task by ID')
    delete_parser.add_argument('id', help='Task ID')
    delete_parser.set_defaults(func=lambda args: delete_task(args.id))

    # If no arguments provided, show help
    if len(sys.argv) == 1:
        parser.print_help()
        sys.exit(1)

    args = parser.parse_args()

    # Call the appropriate function based on the command
    if hasattr(args, 'func'):
        args.func(args)
    else:
        parser.print_help()
        sys.exit(1)


if __name__ == '__main__':
    main()