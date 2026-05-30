
# Lotto Number Generator

This project is a simple web application that generates random lottery numbers.

## Features

*   Generates 6 unique random numbers between 1 and 45.
*   Displays the generated numbers to the user in sorted order.
*   Simple and clean user interface with responsive design.
*   **Dark Mode & Light Mode support**: Users can toggle between themes, with their preference saved in local storage.

## Implementation Details

### Styling (CSS)
*   Uses CSS Variables for color management (`--bg-color`, `--text-color`, etc.).
*   Default theme is Light Mode.
*   Dark Mode is applied via a `.dark-mode` class on the `<body>` element.
*   Smooth transitions between themes.

### Interactivity (JavaScript)
*   Theme toggle logic handles class switching and `localStorage` persistence.
*   Lotto generation logic uses a `Set` to ensure uniqueness and sorts the results.

## Current Task: Implement Theme Support

1.  Update `style.css` to use CSS Variables and define dark mode styles.
2.  Add a theme toggle button to `index.html`.
3.  Update `main.js` to handle the theme toggle functionality.
4.  Push changes to GitHub.
