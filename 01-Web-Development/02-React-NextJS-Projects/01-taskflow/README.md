# TaskFlow

A full-stack personal and team task workspace built with React and Supabase. Sign up for your own account to create, search, filter, and complete private tasks from a clean dashboard, with a dedicated detail page for every task and a light and dark theme.

## Overview

TaskFlow brings modern frontend architecture and a real backend together in one application: component-based UI, client-side routing, global state with Context, reusable custom hooks, data handling with TanStack Query, and authentication plus database persistence with Supabase.

Anyone can sign up and log in to their own workspace. Each user only sees and manages their own tasks, starting with an empty workspace where they can add tasks manually or load a set of sample tasks from a public demo API to explore the app right away.

## Features

- User authentication with Supabase Auth (sign up, log in, and session management)
- Isolated per-user task workspaces so each user only sees their own tasks
- Dashboard with live counts for total, open, and completed tasks
- Add tasks with a title, an optional description, and a category
- Form validation with clear inline error messages
- Search tasks by text and filter them by All, Open, or Done
- Mark tasks as done or delete them directly from the list
- Dedicated task detail page at `/tasks/:id`
- Empty state with a one-click option to load sample tasks
- Custom 404 page for unknown routes
- Light and dark theme with saved UI preferences

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Supabase (Auth and Database)
- JavaScript (ES6+)

## Concepts Practiced

- Full-stack integration with Supabase authentication and per-user data scoping
- Components, props, and conditional rendering
- State management with `useState` and `useEffect`
- Controlled forms and validation
- Immutable state updates for adding, updating, and deleting items
- Global state with the Context API (theme)
- Custom hooks: `useLocalStorage`, `useTheme`, `useLoadDemo`
- Client-side routing with dynamic routes and a catch-all route
- Server requests and mutations with TanStack Query (`useMutation`)

## Live Demo

[Live Demo](https://taskflow.aneesulrehmanpc.workers.dev/)


> [← Back to React Projects](..)