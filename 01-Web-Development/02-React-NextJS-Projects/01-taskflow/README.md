# TaskFlow

A personal and team task workspace built with React. Create, search, filter, and complete tasks from a clean dashboard, with a dedicated detail page for every task and a light and dark theme.

## Overview

TaskFlow is my first complete React project. It brings the core ideas from my React learning path together in one application: component-based UI, client-side routing, global state with Context, reusable custom hooks, and data handling with TanStack Query.

A new user starts with an empty workspace and can either add tasks manually or load a set of sample tasks from a public demo API to explore the app right away.

## Features

- Dashboard with live counts for total, open, and completed tasks
- Add tasks with a title, an optional description, and a category
- Form validation with clear inline error messages
- Search tasks by text and filter them by All, Open, or Done
- Mark tasks as done or delete them directly from the list
- Dedicated task detail page at `/tasks/:id`
- Empty state with a one-click option to load sample tasks
- Custom 404 page for unknown routes
- Light and dark theme
- Tasks and preferences stored in the browser with localStorage

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- JavaScript (ES6+)

## Concepts Practiced

- Components, props, and conditional rendering
- State management with `useState` and `useEffect`
- Controlled forms and validation
- Immutable state updates for adding, updating, and deleting items
- Global state with the Context API (theme)
- Custom hooks: `useLocalStorage`, `useTheme`, `useLoadDemo`
- Client-side routing with dynamic routes and a catch-all route
- Server requests with TanStack Query (`useMutation`)
- Project structure: components, pages, layouts, hooks, context, and utilities

## Project Structure

```text
src/
  components/    Card, EmptyPage, Form, Navbar, TasksList
  context/       ThemeContext
  hooks/         useLoadDemo, useLocalStorage, useTheme
  layouts/       MainLayout
  pages/         Home, TaskDetails, NotFound
  utils/         formatData
  App.jsx
  main.jsx
```

## Getting Started

### Prerequisites

- Node.js 20 or later
- npm

### Installation

```bash
git clone https://github.com/Anees-ul-rehman-1/software-engineering-learning-journey.git
cd software-engineering-learning-journey/01-Web-Development/02-React-NextJS-Projects/01-taskflow
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Live Demo

[Live Demo](ADD-YOUR-LIVE-DEMO-LINK-HERE)

## Future Improvements

- Migrate the project to TypeScript with typed props, state, and hooks
- Edit existing tasks
- Sorting options for the task list

## License

This project is licensed under the MIT License. See the [LICENSE](./LICENSE) file for details.

[← Back to React Projects](https://github.com/Anees-ul-rehman-1/software-engineering-learning-journey/blob/main/01-Web-Development/02-React-NextJS-Projects)
