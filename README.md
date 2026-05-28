# Task Manager Frontend

Frontend application for the Task Manager built using Next.js and Tailwind CSS.

---

## Tech Stack

* Next.js
* React
* TypeScript
* Tailwind CSS
* Axios

---

## Features

* View Tasks
* Create Tasks
* Toggle Task Completion
* Delete Tasks
* API Integration with NestJS Backend

---

## Project Setup

### Install Dependencies

```bash
npm install
```

---

## Run the Frontend Server

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:3001
```

---

## Backend Connection

The frontend communicates with the backend API running on:

```txt
http://localhost:3000
```

API configuration:

```ts
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3000',
});
```

---

## Folder Structure

```txt
app/
│
├── page.tsx
│
lib/
│
└── api.ts
```

---

## Available Features

### Create Task

Add new tasks from the input field.

### Fetch Tasks

Automatically loads tasks from backend API.

### Update Task

Toggle task completion using checkbox.

### Delete Task

Remove tasks from the list.

---

## Future Improvements

* Loading States
* Toast Notifications
* Authentication
* React Query
* Zustand State Management
* Responsive UI Enhancements

---

## Author

Mahesh
