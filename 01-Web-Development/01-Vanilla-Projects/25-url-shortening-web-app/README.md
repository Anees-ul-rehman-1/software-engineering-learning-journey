# Shortly URL Shortening

A responsive URL shortening web app built as a practice project based on the [URL shortening API landing page](https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G) challenge from Frontend Mentor. Users paste a long link, get a shortened version back from a public API, and can copy it with a single click. Recent results are kept between visits.

## Live Demo

- Live site: [VISIT-LIVE-SITE](https://shortly-url-shortener-nine.vercel.app/)
- Source code: [CHECK-SOURCE-CODE](https://github.com/Anees-ul-rehman-1/shortly-url-shortener.git)

## Features

- Fully responsive layout, from small phones to large desktop screens
- Mobile navigation menu that toggles open and closed
- Client-side URL validation using a regular expression, with clear error messages for empty input, invalid links, rate limiting, and network problems
- Shortens links through the spoo.me API
- The submit button is disabled while a request is in progress to prevent duplicate submissions
- One-click copy to clipboard, with visual feedback on success or failure
- The five most recent results are saved in `localStorage` and restored on page load
- Result cards are created from an HTML `<template>`, and user-supplied text is inserted with `textContent` rather than `innerHTML`

## Built With

- HTML5
- Tailwind CSS
- JavaScript (ES modules)
- Vite
- [spoo.me API](https://docs.spoo.me)

## Getting Started

### Prerequisites

- Node.js (a current LTS version is recommended)
- npm

### Installation

```bash
git clone https://github.com/Anees-ul-rehman-1/shortly-url-shortener.git
cd shortly-url-shortener
npm install
```

### Run locally

```bash
npm run dev
```

Vite will print a local address in the terminal. Open it in your browser.

### Production build

```bash
npm run build
npm run preview
```

## Project Structure

```
.
├── index.html
├── src
│   ├── main.js        # Validation, API request, rendering, clipboard, storage
│   ├── style.css      # Tailwind entry point and theme values
│   └── assets
│       └── images     # Logos, icons, and illustrations
└── package.json
```

## How It Works

1. The input is trimmed and checked against a URL pattern before anything is sent.
2. A `POST` request is made to `https://spoo.me/api/v1/shorten` with the original link in a JSON body.
3. On success, the original and shortened links are rendered as a card and added to an array that is stored in `localStorage`.
4. Only the latest five results are kept. Older ones are removed from both the page and storage.
5. Copy buttons are handled through a single click listener on the results container (event delegation), so cards added later work without extra setup.

## API Note

The original challenge suggests the Clean URI API. That service was returning gateway errors while this project was being built, so the app uses the spoo.me API instead. The API request lives in one place in `main.js`, so switching to a different shortening service only requires changing the endpoint and the response field that is read.

## What I Learned

- Working with `fetch`, `async/await`, and handling different failure cases separately (invalid input, API errors, and network errors)
- Why `<template>` and `textContent` are a safer way to render user-supplied text than building HTML strings
- Event delegation for dynamically created elements
- Persisting and restoring state with `localStorage`, including handling missing or corrupted data
- Building a layout with Tailwind CSS utility classes and responsive variants

## Possible Improvements

- Add a button to clear saved results
- Show a loading indicator on the shorten button while a request is running
- Move the API call behind a small serverless function so that a key-based service could be used safely in production

## Author

Anees Ul Rehman

- GitHub: [Anees-ul-rehman-1](https://github.com/Anees-ul-rehman-1)
- Frontend Mentor: [Anees-ul-rehman-1](https://www.frontendmentor.io/profile/Anees-ul-rehman-1)

## Acknowledgments

The design and challenge brief are provided by [Frontend Mentor](https://www.frontendmentor.io?ref=challenge). This project is a personal practice implementation and is not affiliated with Frontend Mentor.

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.