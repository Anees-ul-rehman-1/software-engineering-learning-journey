# Intro Sign-Up Form

A responsive sign-up form component built for the [Frontend Mentor](https://www.frontendmentor.io?ref=challenge) "Intro component with sign-up form" challenge. The form validates every field in the browser and gives clear, accessible feedback to the user.

## Live Demo

- Live site: https://intro-component-with-signup-form-ma-theta.vercel.app/
- Source code: https://github.com/Anees-ul-rehman-1/intro-component-with-signup-form-master.git

## Overview

The layout adapts from small phones to large desktop screens, switching from a stacked layout to a two-column layout and from a mobile to a desktop background image. The form has four fields (first name, last name, email and password) and validates them when the user submits.

### Features

- Responsive, mobile-first layout with separate mobile and desktop backgrounds
- Validation for all fields: required values, email format, and a minimum password length of 8 characters
- Specific error messages shown under the field that needs attention
- Error state cleared as soon as the user starts correcting a field
- Focus moves to the first invalid field after a failed submit
- Success message shown when every field is valid, and the form resets
- Accessibility support: `aria-invalid`, `aria-describedby` linked to each error message, and error messages announced with `role="alert"`

### How validation works

- Whitespace is trimmed before checking that the first name, last name and email are not empty, and before testing the email against a pattern.
- The password is checked as entered, without trimming, so its length is measured exactly as typed.
- Each error message is created next to its field, linked to the input through `aria-describedby`, and removed again on input.
- The form tracks the first invalid field during validation and moves focus to it once all fields have been checked.

This is a front-end practice project. The submitted values are not sent to a server.

## Built With

- HTML5
- [Tailwind CSS](https://tailwindcss.com/)
- Vanilla JavaScript
- [Vite](https://vite.dev/)

## Getting Started

### Prerequisites

- Node.js 18 or later

### Installation

1. Clone the repository and move into the project folder.

   ```bash
   git clone https://github.com/Anees-ul-rehman-1/intro-component-with-signup-form-master.git
   ```

2. Install the dependencies.

   ```bash
   npm install
   ```

3. Start the development server.

   ```bash
   npm run dev
   ```

4. To create a production build and preview it locally:

   ```bash
   npm run build
   npm run preview
   ```

## What I Learned

- Building responsive layouts with Tailwind utility classes, including different background images per breakpoint
- Structuring form validation so that every field is checked in one pass and the first error receives focus
- Why the value used for the empty check and the value used for length or format checks can differ, for example when trimming whitespace
- Making errors accessible with `aria-invalid`, `aria-describedby` and `role="alert"`
- Setting up Open Graph and SEO meta tags, and keeping preview images in Vite's `public` folder so their URLs stay stable after a build

## Possible Improvements

- Send the form data to a backend and handle server-side validation
- Add a show/hide control for the password field
- Add automated tests for the validation logic

## Author

Anees Ul Rehman

- GitHub: [@Anees-ul-rehman-1](https://github.com/Anees-ul-rehman-1)

## Acknowledgements

The design and image assets are provided by [Frontend Mentor](https://www.frontendmentor.io?ref=challenge) for practice purposes and remain the property of their respective owners.

## License

The source code of this project is available under the [MIT License](./LICENSE).
