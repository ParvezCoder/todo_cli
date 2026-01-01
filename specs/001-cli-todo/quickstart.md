# Quickstart: CLI-Based To-Do List Application

## Prerequisites

- Node.js 14.x or higher
- npm or yarn package manager

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd <project-name>
```

2. Install dependencies:
```bash
npm install
```

3. Build the application (if needed):
```bash
npm run build
```

## Basic Usage

### Adding a Task
```bash
node src/cli/index.js add "Buy groceries"
```

### Listing Tasks
```bash
node src/cli/index.js list
```

### Completing a Task
```bash
node src/cli/index.js complete 1
```

### Marking Task as Incomplete
```bash
node src/cli/index.js incomplete 1
```

### Deleting a Task
```bash
node src/cli/index.js delete 1
```

## Available Commands

- `todo add <description>` - Add a new task
- `todo list` - List all tasks with status
- `todo complete <id>` - Mark a task as completed
- `todo incomplete <id>` - Mark a task as incomplete
- `todo delete <id>` - Delete a task by ID
- `todo --help` - Show help information

## Configuration

The application stores tasks in a JSON file located at:
- Unix/Linux/macOS: `~/.todo.json`
- Windows: `%USERPROFILE%\.todo.json`

## Development

To run in development mode:
```bash
npm run dev -- add "Test task"
```

To run tests:
```bash
npm test
```

## Troubleshooting

- If commands are not working, ensure you're using the correct syntax
- If tasks are not persisting, check file permissions for the storage location
- For any errors, check the error messages for guidance on how to fix the issue