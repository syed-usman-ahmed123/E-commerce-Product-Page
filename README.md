# Frontend Mentor - E-commerce Product Page Solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6).

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [Features](#features)
- [My Process](#my-process)
  - [Built With](#built-with)
  - [What I Learned](#what-i-learned)
- [Getting Started](#getting-started)
- [Author](#author)

---

## Overview

### The Challenge

Users are able to:

- View the optimal layout for the site depending on their device's screen size (mobile and desktop).
- See hover states and persistent active indicators for interactive elements on the page.
- Switch the main product image by clicking on thumbnail images (or using previous/next controls on mobile).
- Open a desktop lightbox modal gallery by clicking on the main product image, navigate through slides, and close via button, backdrop click, or the `Escape` key.
- Adjust item quantity and add items to the shopping cart with a live badge counter.
- Open the cart dropdown, review items/total price, remove items from the cart, and close the dropdown by clicking outside.
- Persist cart quantity across page reloads using `localStorage`.

### Screenshot

![Desktop Preview](./design/desktop-preview.jpg)

### Links

- **Live Site URL:** https://usmane-commerce-product-page.netlify.app/
- **Repository URL:** https://github.com/syed-usman-ahmed123/E-commerce-Product-Page

---

## Features

- **Responsive Navigation:** Desktop horizontal nav with persistent active underline state and a smooth slide-in mobile navigation drawer.
- **Interactive Product Gallery:** Synchronized active thumbnail states across both the main product view and the desktop lightbox modal.
- **Lightbox Modal:** Full-screen desktop gallery with keyboard (`Escape`) and overlay dismissal support.
- **Dynamic Shopping Cart:** Real-time cart badge updates, automatic subtotal calculation (`$125.00 × quantity`), item deletion, click-outside closing, and `localStorage` persistence.

---

## My Process

### Built With

- Semantic **HTML5**
- **Tailwind CSS** (utility-first styling & custom CSS variables)
- **Vanilla JavaScript (ES6+)** (DOM manipulation, event delegation, and `localStorage` state management)
- Mobile-first responsive workflow

### What I Learned

- **Synchronized UI State:** Managing shared gallery indices between the main product viewer and the desktop lightbox modal cleanly without duplicating logic.
- **Persistent Navigation States:** Using dynamic class toggling (`border-transparent` vs. `border-[var(--orange)]`) so active navigation indicators persist cleanly after click interactions without layout shifts.
- **Client-Side Persistence & UX:** Combining `localStorage` with click-outside detection and `Escape` key listeners to make interactive components feel responsive and reliable.

---

## Getting Started

To run this project locally:

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   ```
2. Navigate to the project folder:
   ```bash
   cd ecommerce-product-page
   ```
3. Open `index.html` directly in your browser (or launch with a local server such as VS Code Live Server).

---

## Author

- Portfolio - [Syed Usman Ahmed](https://syedusmanahmed.vercel.app/)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/syed-usman-ahmed123)