# Smart Fashion Studio - Premium E-Commerce Website

## Overview
A fully functional, premium fashion e-commerce website built using **Vanilla JavaScript, HTML, and CSS**. No frameworks or libraries were used for the core logic, ensuring a lightweight and scalable architecture.

## Tech Stack (Viva Questions)
- **Frontend**: HTML5, CSS3 (Variables, Flexbox, Grid), Vanilla JavaScript (ES6 Modules).
- **Styling**: Custom CSS with Glassmorphism effects + Bootstrap Grid (only for responsiveness).
- **Data Persistence**: `localStorage` (Simulating a database for Cart, User, and Orders).
- **External Assets**: Phosphor Icons, Google Fonts (Poppins/Inter), Unsplash Images.

## Core Features & Logic
1.  **Dynamic Product Loading (`data.js`)**:
    - Uses a Factory Pattern to generate 200+ products programmatically.
    - Ensures scalability without hardcoding HTML.
    
2.  **Authentication (`auth.js`)**:
    - Stores user credentials in `localStorage`.
    - Simple check against stored array for Login/Signup.

3.  **Shopping Cart (`cart.js`)**:
    - CRUD operations: Add, Remove, Update Quantity.
    - Persists data in `localStorage` so items remain after refresh.
    - Auto-calculates totals.

4.  **Order System (`orders.js`)**:
    - Simulates an order lifecycle (Placed -> Shipped -> Delivered).
    - Uses time-diff logic to auto-advance status every 15 seconds for demonstration.

## Folder Structure
- `css/`: All styling modules (base, layout, components).
- `js/`: Application logic using ES6 modules.
- `index.html`: Entry point.

## How to Run
Simply open `index.html` in any modern web browser. No server required (though Live Server is recommended for Module support).
