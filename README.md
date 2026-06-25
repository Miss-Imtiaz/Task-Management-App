# Task Management App (React)

A simple CRUD task manager built with React functional components, `useState`/`useEffect`, and Axios.

## Features
- **Create**: Add new tasks via a form
- **Read**: Fetch initial tasks from a mock API (JSONPlaceholder) using Axios
- **Update**: Edit task titles, and toggle "completed" status with a checkbox
- **Delete**: Remove tasks from the list
- Component-based structure: `App` -> `TaskForm`, `TaskList` -> `TaskItem`

## Project Structure
```
task-management-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TaskForm.js
│   │   ├── TaskList.js
│   │   └── TaskItem.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
└── package.json
```

## How to Run

1. Install dependencies:
   ```
   npm install
   ```

2. Start the development server:
   ```
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Notes
- This app uses `https://jsonplaceholder.typicode.com/todos` as a mock REST API via Axios, since JSONPlaceholder doesn't actually persist changes server-side, all CRUD updates are reflected in local React state (`useState`) so the UI behaves correctly and instantly.
- If your assignment requires connecting to your own backend, just change the `API_URL` constant at the top of `App.js`.

## Learning Outcomes Demonstrated
- **React basics**: JSX, functional components, props
- **State management**: `useState` for tasks, form input, and edit mode; `useEffect` for data fetching
- **Component reusability**: `TaskItem` is reused for every task in the list; `TaskForm` is reused for both adding and editing
