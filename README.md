# 2025 Wrap - Project Walkthrough

## Overview
This project is a high-performance, interactive "Year in Review" for 2025, built with **Vite**, **Vanilla JavaScript**, and **GSAP**. It features a "Spotify Wrapped" style scrolling experience with a dedicated section for Peru.

## Tech Stack
- **Vite**: For lightning-fast development and optimized production builds.
- **Vanilla JS**: For maximum performance and direct DOM manipulation.
- **GSAP (GreenSock)**: For complex, timeline-based animations (industry standard).
- **CSS Variables**: For a consistent "Premium" design system.

## Project Structure
```
src/
├── main.js           # Entry point & Scroll Logic
├── style.css         # Global styles & Variables
├── sections/         # Modular section logic
│   ├── intro.js      # Landing sequence
│   ├── global.js     # Global milestones
│   ├── peru.js       # Peru specific highlights
│   └── outro.js      # Replay & Summary
└── assets/           # Images (currently using CSS gradients)
```

## How to Run
1. **Install Dependencies** (if not already done):
   ```bash
   npm install
   ```
2. **Start Development Server**:
   ```bash
   npm run dev
   ```
3. **Open in Browser**:
   Navigate to `http://localhost:5173` (or the port shown in the terminal).

## Features
- **Scroll Snapping**: Smooth transitions between sections.
- **Staggered Animations**: Elements animate in sequentially using GSAP timelines.
- **Responsive Design**: Adapts to different screen sizes (mobile-first approach recommended for future polish).
- **Simulated Content**: Since it's "2025", we've included futuristic milestones like AGI Awakening and Peru's Tech Hub status.

## Customization
To add more sections, simply create a new file in `src/sections/`, export `render` and `animate` functions, and import it in `src/main.js`.
