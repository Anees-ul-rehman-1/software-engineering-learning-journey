# Ping Coming Soon Page

A responsive coming soon page built for the [Frontend Mentor](https://www.frontendmentor.io/challenges/ping-single-column-coming-soon-page-5cadd051fec04111f7b848da) "Ping coming soon page" challenge. Visitors enter their email address, and if it is valid, a confirmation email is sent to them through a serverless function.

## Live Demo

- Live site: https://ping-coming-soon-page-opal.vercel.app/
- Source code: https://github.com/Anees-ul-rehman-1/ping-coming-soon-page

## Overview

The page follows the challenge design and adapts from small phones to large desktop screens. The email form is validated in the browser first and then validated again on the server before any message is sent.

### Features

- Responsive layout, designed mobile-first and enhanced for larger screens
- Hover and transition effects on interactive elements
- Client-side email validation with clear, specific error messages
- Server-side validation in a Vercel serverless function
- Confirmation email delivered to the address the visitor entered
- Success and error feedback without a page reload
- Submit button is disabled while a request is in progress to prevent duplicate submissions
- Accessibility support: labelled input, `aria-invalid`, `aria-describedby` and an alert region for errors

## Built With

- HTML5
- [Tailwind CSS](https://tailwindcss.com/) v4
- Vanilla JavaScript (`fetch` with `async/await`)
- [Vite](https://vite.dev/)
- [Vercel Serverless Functions](https://vercel.com/docs/functions)
- [Nodemailer](https://nodemailer.com/) with Gmail SMTP

## Project Structure

```
.
├── api/
│   └── subscribe.js      Serverless function that validates the email and sends the message
├── src/                  Styles, scripts and image assets
├── index.html
├── vite.config.js
├── .env.example          Names of the required environment variables
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18 or later
- A Gmail account with 2-Step Verification enabled, and an [App Password](https://support.google.com/accounts/answer/185833) generated for it
- The [Vercel CLI](https://vercel.com/docs/cli) (`npm install -g vercel`)

### Installation

1. Clone the repository and move into the project folder.

   ```bash
   git clone https://github.com/Anees-ul-rehman-1/ping-coming-soon-page.git
   cd ping-coming-soon-page
   ```

2. Install the dependencies.

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root, using `.env.example` as a reference.

   ```
   GMAIL_USER=your-gmail-address
   GMAIL_APP_PASSWORD=your-app-password
   ```

   The `.env` file is listed in `.gitignore` and must never be committed.

4. Start the development server.

   ```bash
   vercel dev
   ```

   The site is served at `http://localhost:3000`, and the serverless function is available at `/api/subscribe`.

Running `npm run dev` starts only the Vite front end. The page will load, but form submissions will fail because the `api` folder is not served by Vite.

## How the Email Feature Works

1. The visitor submits the form. JavaScript checks the address against a pattern and shows an error message if it is empty or invalid.
2. For a valid address, the browser sends a `POST` request with a JSON body to `/api/subscribe`.
3. The serverless function accepts only `POST` requests, validates the address again, and responds with a `400` status if it is invalid.
4. The function authenticates with Gmail through Nodemailer, using credentials from environment variables, and sends the confirmation message.
5. The function responds with `200` on success or `500` on failure, and the page shows the matching message.

## Deployment

The project is deployed on Vercel. The `GMAIL_USER` and `GMAIL_APP_PASSWORD` variables must be added in the Vercel project settings under Environment Variables, because the local `.env` file is not part of the repository. Environment variables apply to new deployments, so redeploy after adding or changing them.

## What I Learned

- Building a layout with Tailwind's utility classes and its mobile-first breakpoints
- Defining custom design values with Tailwind v4 theme variables
- Handling form validation and user feedback in JavaScript
- Sending data with `fetch`, and why `response.ok` has to be checked because HTTP error statuses do not trigger `catch`
- How a serverless function works, and why validation must be repeated on the server
- Keeping credentials out of source control with environment variables

## Known Limitations and Future Improvements

- Emails are sent from a personal Gmail account, which suits a demo but not production. A transactional email service with a verified domain would be the next step.
- Email addresses are not stored; only a confirmation message is sent.
- The endpoint has no rate limiting or spam protection yet. A honeypot field or rate limiter would reduce abuse.
- The error message does not clear while the visitor types a corrected address.

## Author

Anees Ul Rehman

- GitHub: [@Anees-ul-rehman-1](https://github.com/Anees-ul-rehman-1)

## Acknowledgements

The design and image assets are provided by [Frontend Mentor](https://www.frontendmentor.io/challenges/ping-single-column-coming-soon-page-5cadd051fec04111f7b848da) for practice purposes and remain the property of their respective owners.

## License

The source code of this project is available under the [MIT License](./LICENSE).
