# Blueprint: Interactive Chat Story

## Overview

This project is a simple interactive story game where the user chats with four characters to solve a mystery. The user can select a character to chat with, and the conversation unfolds through a series of predefined messages and interactive choices.

## Project Outline

*   **`index.html`**: The main HTML file that contains the structure for the character selection screen and the chat interface.
*   **`style.css`**: The CSS file for styling the application, including the chat bubbles and overall layout.
*   **`main.js`**: The JavaScript file that handles the game logic, including displaying messages, handling user choices, and managing the conversation flow.
*   **`blueprint.md`**: This file, which serves as a single source of truth for the project's design, features, and current development plan.

## Implemented Features

*   **Initial Setup**: Basic HTML structure, CSS styling, and JavaScript logic.
*   **Animations**: Implemented slide transitions for screens and fade-in animations for messages.
*   **Vertical Card Design**: Character profiles are styled as clean, single-column vertical cards with internal spacing and image zoom functionality.
*   **Scrolling**: The character list is scrollable.

## Current Plan: Refine Responsive Layout

1.  **Implement Responsive Design**: Use CSS media queries to create a different layout for desktop screens.
    *   **Mobile (Default)**: Maintain the current single-column layout.
    *   **Tablet (Medium Screens)**: Switch to a two-column grid layout.
    *   **Desktop (Wider Screens)**: Switch to a four-column grid layout to display all characters in a single row.
2.  **Adjust Container Width**: Widen the main app container on desktop to accommodate the new grid layout.
