# React Todo App

## Task 3: Front-End Framework Basics (React.js)

A simple and interactive Todo List application built using **React.js** and **Vite**.  
This project was developed to practice the fundamental concepts of React, including functional components, hooks, and component communication.

---

## Project Overview

The React Todo App allows users to manage their daily tasks through a simple interface.

Users can:

- Add new tasks
- View all tasks
- Edit existing tasks
- Delete tasks

The application uses React state management to handle task data dynamically without requiring a backend database.

---

## Features

### Add Tasks
- Users can enter a new task using the input field.
- New tasks are added instantly to the task list.

### View Tasks
- All created tasks are displayed dynamically.
- Tasks are rendered using React components.

### Edit Tasks
- Users can modify existing tasks.
- Updated task information is reflected immediately.

### Delete Tasks
- Users can remove tasks from the list.

---

## Technologies Used

### Frontend

- React.js
- Vite
- JavaScript (ES6+)
- CSS3
- HTML5

---

## React Concepts Practiced

This project demonstrates:

### Functional Components

The application is divided into reusable components:

- `TaskForm`
- `TaskList`

### React Hooks

Used:

- `useState`

The `useState` hook manages:

- Task list data
- Input values
- Editing state

### Props

Props are used for communication between components.

Examples:

- Passing `addTask` function from `App.jsx` to `TaskForm`
- Passing tasks and delete/edit functions from `App.jsx` to `TaskList`

---

## Project Structure
