# Age Calculator

A simple web application that calculates a person's exact age in years, months, and days based on their date of birth.

## Live Demo

[Live demo](https://age-calculator-one-drab.vercel.app/)

## Features

- Editable date input fields for day, month, and year, combining dropdown suggestions with free typing
- Dynamic day list that updates based on the selected month and year (handles leap years correctly)
- Validates that the entered date actually exists (rejects invalid combinations such as February 31)
- Prevents future dates of birth from being submitted
- Calculates and displays age broken down into years, months, and days
- Remembers the last entered date and result using local storage, so the values persist between visits
- Loading screen with a minimum display time to avoid an abrupt flash on fast page loads
- Responsive layout for both desktop and mobile screens

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla, no frameworks)
- Lucide Icons

## How It Works

The calculator takes the entered day, month, and year and builds a JavaScript Date object from them. Because JavaScript automatically adjusts invalid dates instead of rejecting them, the app checks the resulting date against the original input to confirm it is valid. Once a valid date of birth is confirmed, the app compares it against the current date and works out the difference in years, months, and days, adjusting for cases where the day or month of the current date falls before that of the birth date.

After each calculation, the entered date and the resulting age are saved to the browser's local storage, and are loaded back automatically the next time the page is opened.

## Running Locally

1. Clone the repository
2. Open `index.html` in your browser

No build steps or dependencies are required.

## License

This project is licensed under the MIT License. See the LICENSE file for details.

## Author

[Anees Ul Rehman](https://github.com/Anees-ul-rehman-1)
