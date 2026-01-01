# Data Model: CLI-Based To-Do List Application

## Task Entity

**Description**: Represents a single to-do item in the application

**Fields**:
- `id` (string/number): Unique identifier for the task
- `description` (string): The text content of the task
- `completed` (boolean): Status indicating if the task is completed
- `createdAt` (Date/ISO string): Timestamp when the task was created
- `updatedAt` (Date/ISO string): Timestamp when the task was last modified

**Validation Rules**:
- `id` must be unique within the task list
- `description` must not be empty or only whitespace
- `completed` must be a boolean value
- `createdAt` must be a valid timestamp
- `updatedAt` must be a valid timestamp

**State Transitions**:
- `pending` → `completed`: When user marks task as complete
- `completed` → `pending`: When user marks task as incomplete

## Task List Collection

**Description**: A collection of Task entities stored in a JSON file

**Structure**:
```json
{
  "tasks": [
    {
      "id": 1,
      "description": "Buy groceries",
      "completed": false,
      "createdAt": "2026-01-02T10:00:00Z",
      "updatedAt": "2026-01-02T10:00:00Z"
    },
    {
      "id": 2,
      "description": "Walk the dog",
      "completed": true,
      "createdAt": "2026-01-02T09:30:00Z",
      "updatedAt": "2026-01-02T09:45:00Z"
    }
  ]
}
```

**Validation Rules**:
- Each task in the collection must have a unique `id`
- The collection should not exceed a reasonable size (e.g., 10,000 tasks) to maintain performance
- All timestamps must be in ISO 8601 format

## File Storage Schema

**Description**: The structure of the JSON file used for persistent storage

**Location**: Default to user's home directory as `.todo.json` or in current working directory as `.todo.json`

**Schema**:
- Root object with `tasks` array property
- Each task in the array follows the Task entity structure
- File should be valid JSON format
- File permissions should allow read/write for the owner only