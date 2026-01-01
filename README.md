# CLI-Based To-Do List Application (Python)

A simple and efficient command-line interface to-do list application that allows you to manage your tasks directly from the terminal. This is the Python version of the original JavaScript application.

## Features

- Add new to-do tasks
- List all tasks with status indicators
- Mark tasks as completed or incomplete
- Delete tasks by identifier
- Persistent storage using a local JSON file

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cli-todo-app
```

2. Install the package:
```bash
pip install -e .
```

## Usage

### Add a new task
```bash
todo add "Buy groceries"
```

### List all tasks
```bash
todo list
```

### Mark a task as completed
```bash
todo complete 1
# or
todo done 1
```

### Mark a completed task as incomplete
```bash
todo incomplete 1
# or
todo undo 1
```

### Delete a task
```bash
todo delete 1
# or
todo remove 1
```

### Get help
```bash
todo --help
```

## Storage

Tasks are stored in a JSON file located at `~/.todo.json` in your home directory.

## Commands

- `todo add <description>` - Add a new task
- `todo list` - List all tasks with status indicators
- `todo complete <id>` or `todo done <id>` - Mark a task as completed
- `todo incomplete <id>` or `todo undo <id>` - Mark a task as incomplete
- `todo delete <id>` or `todo remove <id>` - Delete a task by ID

## Development

To run in development mode:
```bash
python main.py [command]
```

## License

MIT