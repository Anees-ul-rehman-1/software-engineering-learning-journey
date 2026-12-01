# Guess My Number

A responsive number guessing game built with HTML, CSS, and Vanilla JavaScript.

The player sets a minimum and maximum range, and the game generates a random number within that range. The player then submits guesses and receives immediate feedback for correct and incorrect attempts.

## Live Demo

[Live Demo](https://guess-my-number-game-chi-eight.vercel.app/)

## Features

- Custom minimum and maximum number range
- Random target number generation
- Guess validation
- Attempt history
- Success and error feedback
- Keyboard input support
- Reset functionality
- Sound effects for user interactions
- Animated feedback for different game states
- Responsive layout for different screen sizes
- Accessible labels for form inputs
- Responsive typography using CSS `clamp()`

## How to Play

1. Enter a minimum number.
2. Enter a maximum number.
3. Enter your guess.
4. Click the `Guess` button or press `Enter`.
5. Continue guessing until you find the target number.
6. Change the range to start a new round.
7. Use the `Reset` button to clear the current game.

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- CSS Custom Properties
- CSS Flexbox
- CSS Animations
- Google Fonts

## Project Structure

```text
guess-my-number-game/
│
├── index.html
├── style.css
├── script.js
│
├── images/
│   └── logo.webp
│
├── sound/
│   ├── keyword.wav
│   ├── wrong.wav
│   ├── pophint.wav
│   └── success.wav
│
├── README.md
├── LICENSE
└── .gitignore
```

## Game Logic

The game generates a random target number based on the selected range. When the range changes, a new round is created and the previous attempt history is cleared.

Each submitted guess is compared with the target number. The interface then displays the appropriate success, error, or input feedback and records the attempt in the game history.

## Responsive Design

The interface uses responsive CSS techniques to adapt the layout and typography to different screen sizes.

CSS custom properties are used for the main color system, while `clamp()` is used for responsive spacing and typography.

## Accessibility

The project includes:

- Semantic HTML elements
- Descriptive page metadata
- Alternative text for the logo
- Labels for number inputs
- Visually hidden labels where appropriate
- Keyboard interaction support

## Installation

No build tools or package installation are required.

Clone the repository:

```bash
git clone https://github.com/Anees-ul-rehman-1/guess-my-number-game.git
```

Open the project directory:

```bash
cd guess-my-number-game
```

Then open `index.html` in your browser.

## Deployment

This project can be deployed as a static website using platforms such as Vercel or GitHub Pages.

No build command is required because the project uses plain HTML, CSS, and Vanilla JavaScript.

## Author

Anees Ul Rehman

GitHub: [Anees-ul-rehman-1](https://github.com/Anees-ul-rehman-1)

## License

This project is licensed under the MIT License. See the `LICENSE` file for details.