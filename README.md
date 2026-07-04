# Memory Card Game
Built with React, this memory game designed to test cognitive recall by requiring users to click every card in a displayed grid exactly once. The entire board shuffles randomly after every click. If a user selects the same character twice, the score streak immediately resets to zero.

## Live Demo
https://helpful-starship-49e47b.netlify.app/

## Learning Process & Technical Implementation
* **Derived State for Optimization:** Kept the application state lean by calculating the current score directly from the `clickedList.length` instead of creating a redundant `useState` for the current score, deriving it on the fly prevents synchronization bugs and unnecessary re-renders.
* **Concurrent Fetching & Error Handling:** Implemented an asynchronous `getGifData` function that utilizes `Promise.allSettled` to fetch multiple queries from the Giphy API concurrently. If an individual fetch fails, the logic catches it and assigns an empty string to the `src` property, which the `Card` component uses to conditionally render an error message.
* **Strict Mode Effect Management:** Initialized a `hasFetched` variable outside the component scope and utilizing a cleanup function inside useEffect, I ensured the API fetching logic only triggers exactly once on mount.

## Features
* **Scoreboard:** Tracks the user's current score based on length of clickedList and persists a "Best Score" across the session to encourage replayability.
* **Dynamic Shuffling:** Shuffles cards on mount and every time the user selects a card.
* **Dynamic Media:** Fetches and displays a customized list of character GIFs using the Giphy API.

## Technologies Used
* React (Hooks: `useState`, `useEffect`, Derived State)
* Giphy API (Asynchronous JS, `Promise.allSettled`)
* CSS (Custom styling and layout)
* Vite
