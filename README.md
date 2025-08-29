# TASK API - NODE JS

## Requeriments

1. NodeJs (v22+)

## Clone project

```bash
git clone https://github.com/Desarrollo2Abitmedia/task-api.git
cd task-api
```

## Run project

```bash
npm start
```

## Exposed APIs

Base URL: `http://localhost:3000`

### Authentication

```bash
npm start
```

## Exposed APIs

Base URL: `http://localhost:3000`

### Authentication

- **Login**: `POST /auth/login`

  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

- **Register**: `POST /register`

  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```

### Tasks

- **Create Task**: `POST /tasks`

  ```json
  {
    "title": "New Task",
    "description": "Task description"
  }
  ```

- **Get All Tasks**: `GET /tasks`
- **Get Task by ID**: `GET /tasks/:id`
- **Update Task by ID**: `PUT /tasks/:id`

  ```json
  {
    "title": "Updated Task",
    "description": "Updated description"
  }
  ```

- **Delete Task by ID**: `DELETE /tasks/:id`

### Comments

- **Add Comment**: `POST /tasks/:id/comments`

  ```json
  {
    "text": "This is a comment"
  }
  ```

- **Get Comments**: `GET /tasks/:id/comments`

```json
{
  "comments": [
    {
      "id": "comment_id",
      "text": "This is a comment"
    }
  ]
}
```
