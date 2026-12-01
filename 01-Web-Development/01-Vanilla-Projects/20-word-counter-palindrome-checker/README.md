# Word Counter & Palindrome Checker

A simple text utility tool that provides instant text statistics and palindrome checking, built with vanilla HTML, CSS, and JavaScript.

## Live Demo

[View Live Project](http://word-counter-palindrome-checker.vercel.app/)

## Features

### Word Counter
- Counts total characters, including spaces
- Counts words, correctly handling extra or trailing spaces
- Counts sentences based on sentence-ending punctuation (`.`, `?`, `!`)
- Counts spaces, including tabs and newlines
- Updates statistics in real time as the user types

### Palindrome Checker
Includes two modes that the user can switch between:

- **Whole Text mode** — checks whether the entire input, once lowercased and stripped of spaces and punctuation, reads the same forwards and backwards (e.g. "A man a plan a canal Panama")
- **Extract Words mode** — scans a paragraph and picks out every individual word within it that is itself a palindrome

Both modes are case-insensitive and ignore punctuation.

### Data Persistence
Text entered in both tools, along with the calculated word counter statistics, is saved to the browser's local storage and restored automatically on the next visit.

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla, ES6+)
- [Lucide Icons](https://lucide.dev/)

## Project Structure

```
├── index.html
├── style.css
├── script.js
└── README.md
```

## Getting Started

1. Clone the repository
   ```
   git clone https://github.com/Anees-ul-rehman-1/word-counter-palindrome-checker.git
   ```
2. Open `index.html` in your browser

No build steps or dependencies are required to run this project locally.

## Author

**Anees Ul Rehman**
GitHub: [Anees-ul-rehman-1](https://github.com/Anees-ul-rehman-1)

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
