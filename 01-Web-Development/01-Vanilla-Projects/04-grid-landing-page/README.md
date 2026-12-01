# Grid Landing Page - Frontend Mentor Challenge
- This is my solution to the **Grid Landing Page** challenge from Frontend Mentor.  
The project is built using **HTML and CSS**, with a focus on CSS Grid, Flexbox, a toggleable mobile menu, and responsive design across breakpoints.
---
## Live Demo
- [Click here for live demo](https://grid-landing-page-frontend-mentor.netlify.app/)
---
## Built With
- HTML5 (Semantic Structure)
- CSS3
- CSS Grid (2x2 stats grid)
- Flexbox (navbar, hero layout)
- Vanilla JavaScript (menu toggle - written with ChatGPT's help since I haven't learned JS yet)
- Responsive Design (media queries)
---
## Features
- Split hero layout with heading/bio on one side and a stats grid on the other
- 2x2 responsive stats grid built with CSS Grid
- Toggleable slide-in mobile menu with icon swap (bars ↔ close)
- Sticky hero content on tablet breakpoint
- Two custom breakpoints: mobile (≤767px) and tablet (768px-1100px)
---
## What I Learned
- How to build a stats grid using `grid-template-columns: repeat()` instead of manually positioning items
- How to decide between Flexbox and Grid depending on the layout (flex for nav/hero split, grid for the stats cards)
- How to animate a slide-in menu using `right` positioning and `transition`, without needing JS for the animation itself
- How `position: sticky` behaves inside a flex container, and using it to keep the left hero content in view while scrolling
- Using `box-shadow` as a lightweight alternative to `border` to avoid border-collapse issues on grid items
---
## Challenges Faced
- Deciding how to handle the navbar on mobile without JS knowledge yet - kept the navbar non-responsive intentionally and focused on getting the hero and stats grid responsive first
- Getting the stats grid to collapse cleanly into a single column on smaller screens
- Working with `position: sticky` for the first time and understanding what container conditions it needs to actually stick
- Since I haven't covered JS yet, I had ChatGPT write the menu toggle script so I could still ship a working interactive menu - I understand what it does, but I didn't write it myself
---
## Future Improvements
- Make the navbar links/menu button fully responsive across all breakpoints once I learn JS properly
- Add focus states for keyboard navigation (menu button, links)
- Fix hardcoded `<br>` tags in the heading/bio so text wraps naturally instead of breaking at fixed points
- Add a `max-width` container for very large/wide screens
- Improve alt text on icons to be more descriptive for screen readers
---
## Links
- Challenge: [Challenge](https://www.frontendmentor.io/challenges/grid-landing-page)
- GitHub Repo: https://github.com/Anees-ul-rehman-1/grid-landing-page.git
---
## Author
- Name: Anees Ul Rehman
- GitHub: [Anees Ul Rehman](https://github.com/Anees-ul-rehman-1)
- Frontend Mentor: [@Anees-ul-rehman-1](https://www.frontendmentor.io/profile/Anees-ul-rehman-1)
