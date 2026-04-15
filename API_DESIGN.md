# API Design - Simple Note App

## Endpoints (via Supabase)
- **GET** `/notes`: Fetches all notes (Order: created_at DESC).
- **POST** `/notes`: Creates a new note (Required: title, content).
- **DELETE** `/notes?id=eq.{id}`: Deletes a specific note.

## Data Structure
| Field | Type | Description |
| :--- | :--- | :--- |
| id | uuid | Primary Key (Auto-generated) |
| created_at | timestamp | Date of creation |
| title | text | The note headline |
| content | text | The note body |