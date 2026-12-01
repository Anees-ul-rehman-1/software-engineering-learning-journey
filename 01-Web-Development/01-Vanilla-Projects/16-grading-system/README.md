# GradeFlow — Student Grading System

GradeFlow is a modern, browser-based student grading system for managing subjects, calculating academic performance, and generating printable result cards — built entirely with vanilla HTML, CSS, and JavaScript.

## Features

- **Student Info Form** — Enter student name, father's name, class, academic term, and date; syncs live across the dashboard and result card.
- **Dynamic Subject Table** — Add or remove unlimited subjects, each with its own obtained/total marks.
- **Real-Time Calculations** — Percentage, grade, and pass/fail status update instantly as marks are entered.
- **Grand Summary** — Auto-calculated grand total, grand percentage, and overall grade across all subjects.
- **Performance Overview** — Live progress bars per subject.
- **Printable Result Card** — A styled, school-report-style card with student info, subject breakdown, and signature section.
- **PDF Export** — Download the result card as a PDF (via `html2canvas` + `jsPDF`).
- **Direct Print** — Print the result card straight from the browser with dedicated print styles.
- **Data Persistence** — All data is saved to `localStorage`, so nothing is lost on refresh.
- **Responsive Layout** — Collapsible sidebar navigation and responsive grid layouts for different screen sizes.

## Tech Stack

- HTML5
- CSS3 (custom properties / CSS variables, responsive design, print media queries)
- Vanilla JavaScript (DOM manipulation, event handling, `localStorage`)
- [Lucide Icons](https://lucide.dev/) — icon set
- [html2canvas](https://html2canvas.hertzen.com/) — for rendering the result card as an image
- [jsPDF](https://github.com/parallax/jsPDF) — for PDF generation

## Project Structure

```
├── index.html          # Main app structure
├── style.css           # Core styling (form, table, summary, result card)
├── sidebarNavbar.css   # Sidebar, navbar, and layout styling
├── script.js           # App logic (calculations, DOM updates, storage)
└── images/             # Logos and favicon
```

## Getting Started

No build tools or dependencies required — it's a static site.

1. Clone the repo:
   ```bash
   git clone https://github.com/Anees-ul-rehman-1/gradeflow-webApplication.git
   ```
2. Open `index.html` in your browser — that's it.

## Live Demo

[View live on Vercel](https://gradeflow-web-application.vercel.app/) 

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

## Author

[Anees Ul Rehman](https://www.github.com/Anees-ul-rehman-1)
