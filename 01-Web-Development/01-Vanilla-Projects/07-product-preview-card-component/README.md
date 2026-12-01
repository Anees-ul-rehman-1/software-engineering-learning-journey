# Frontend Mentor - Product Preview Card Component

This is my solution to the [Product Preview Card Component challenge](https://www.frontendmentor.io/challenges/product-preview-card-component-GO7UmttRfa) on Frontend Mentor.

## Overview

### The challenge

The goal of this challenge was to build a responsive product preview card component and make it as close as possible to the provided mobile and desktop designs.

Users should be able to:

- View the optimal layout depending on their device's screen size
- See hover and focus states for interactive elements

## Links

- [Live Site](https://example.com/live-site)
- [GitHub Repository](https://github.com/Anees-ul-rehman-1/product-preview-card-component.git)
- [Frontend Mentor Solution](https://example.com/frontend-mentor-solution)

## Built with

- Semantic HTML5
- CSS3
- Flexbox
- CSS Grid
- Responsive design
- CSS `min()`
- CSS `calc()`
- CSS `clamp()`
- CSS media queries
- Google Fonts
- Background images

## My process

I started by creating the structure of the product card using HTML and then built the styling from the mobile layout before adding the desktop layout with a media query.

For the responsive layout, I used Flexbox for the mobile card structure and CSS Grid for the two-column desktop layout.

I also practiced modern CSS sizing functions such as `min()`, `calc()`, and `clamp()` to make the card width, spacing, and typography more responsive.

### Responsive card width

I used `min()` together with `calc()` to keep the card from becoming too wide while maintaining space around it on smaller screens.

```css
width: min(calc(100% - 2rem), 600px);
```

This allows the card to use the available space on smaller screens while limiting its maximum width on larger screens.

### Responsive typography

I used `clamp()` for the main heading so that the font size could scale smoothly between a minimum and maximum value.

```css
font-size: clamp(2rem, 5vw, 2.5rem);
```

I also used `clamp()` for some spacing to practice creating more flexible layouts.

### Desktop layout

At the desktop breakpoint, the card changes from a vertically stacked layout to a two-column layout using CSS Grid.

```css
grid-template-columns: 1fr 1fr;
```

This creates an equal-width image and content section.

## What I learned

This project helped me improve my understanding of responsive CSS and how different CSS layout and sizing techniques work together.

The main concepts I practiced were:

- Creating responsive layouts with media queries
- Using Flexbox for layout and alignment
- Using CSS Grid for a two-column layout
- Understanding how `min()` works with `calc()`
- Using `clamp()` for controlled fluid sizing
- Working with percentage and fixed heights
- Using background images with `background-size: cover`
- Switching between mobile and desktop background images
- Understanding how child element heights relate to their parent
- Keeping CSS values controlled instead of making everything fluid

One of the biggest things I learned from this project was that responsive CSS does not mean using `clamp()` everywhere. Different properties need different approaches depending on the design.

## Continued development

In my next projects, I want to continue improving:

- Responsive design
- CSS Grid and Flexbox
- `min()`, `max()`, `clamp()`, and `calc()`
- Accessibility and semantic HTML
- Hover and focus states
- Writing cleaner and more maintainable CSS
- Building layouts without relying too heavily on fixed dimensions

## Author

- Frontend Mentor - [Anees Ul Rehman](https://www.frontendmentor.io/profile/Anees-ul-rehman-1)
- GitHub - [Anees Ul Rehman](https://github.com/Anees-ul-rehman-1)