# API Contracts: CLI-Based To-Do List Application

## Command Interface Contracts

### Add Command
- **Command**: `todo add <description>`
- **Input**: Task description as string argument
- **Output**: Success message with task ID or error message
- **Side Effects**: New task added to task list with pending status
- **Validation**: Description must not be empty

### List Command
- **Command**: `todo list`
- **Input**: None
- **Output**: Formatted list of all tasks with status indicators
- **Side Effects**: None
- **Validation**: None

### Complete Command
- **Command**: `todo complete <id>`
- **Input**: Task ID as numeric argument
- **Output**: Success message or error if task doesn't exist
- **Side Effects**: Task status changed to completed
- **Validation**: Task ID must exist in the task list

### Incomplete Command
- **Command**: `todo incomplete <id>`
- **Input**: Task ID as numeric argument
- **Output**: Success message or error if task doesn't exist
- **Side Effects**: Task status changed to pending
- **Validation**: Task ID must exist in the task list

### Delete Command
- **Command**: `todo delete <id>`
- **Input**: Task ID as numeric argument
- **Output**: Success message or error if task doesn't exist
- **Side Effects**: Task removed from task list
- **Validation**: Task ID must exist in the task list

## Data Contracts

### Task Entity Contract
```json
{
  "id": "number (unique identifier)",
  "description": "string (non-empty)",
  "completed": "boolean",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

### Task List Contract
```json
{
  "tasks": "array of Task entities"
}
```

## Error Response Contract
All commands return error messages in the format:
```
Error: <descriptive message>
```

## Success Response Contract
Commands return success messages in the format:
```
Success: <descriptive message>
```

## Storage Contract
- Data stored in JSON format
- File location: platform-specific user directory
- File permissions: Readable and writable by owner only