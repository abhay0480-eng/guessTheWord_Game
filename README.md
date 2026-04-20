# 🎬 Guess the Bollywood Movie

A fun, interactive word-guessing game built with **React** where players try to guess a Bollywood movie name letter by letter — before 10 wrong guesses eliminate all the food items!

---

## 🧩 Problem Statement

Build a Hangman-style word guessing game with a twist:

- Instead of a traditional stick-figure, the player has **10 food items** displayed on screen.
- Each **wrong guess removes (discards) a food item** — visually fading it out with a ❌ marker.
- The player must guess the hidden **Bollywood movie name** before all 10 food items are gone.
- On **winning**, a confetti celebration is triggered 🎉.
- On **losing**, the correct answer is revealed with unguessed letters highlighted in red.
- A **"New Game"** button allows replaying with a random movie from a pool of 90+ titles.

---

## 🚀 Techniques & Concepts Used

### React Hooks

| Hook | Purpose |
|------|---------|
| `useState` | Manages three pieces of state — `currentWord`, `guessedLetters`, and `wrongGuessedLetters` |

### Derived State (No Extra State Needed)

Instead of storing win/loss in separate state variables, they are **derived on every render**:

```js
const isGameWon = currentWord
  .split('')
  .every((letter) => guessedLetters.includes(letter.toLowerCase()));

const isGameLost = wrongGuessedLetters.length === 10 && !isGameWon;
```

> This avoids state synchronisation bugs and keeps the source of truth minimal.

### Array `.map()` for Rendering

- **Blanks / Revealed Letters** — `currentWord.split("").map(...)` renders the letter grid.
- **Keyboard** — `Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i))` dynamically generates A–Z buttons.
- **Food Items** — `foodItems.map(...)` with a conditional `isDiscarded` flag for visual feedback.

### Conditional Styling (Tailwind CSS)

Dynamic class names are computed inline based on game state:

```jsx
// Keyboard button colors
const bgColor = wrongGuessedLetters.includes(letter)
  ? "bg-[#EC5D49]"   // red  → wrong
  : guessedLetters.includes(letter)
  ? "bg-[#10A95B]"   // green → correct
  : "bg-[#FCBA29]";  // yellow → untouched
```

### Component Composition & Props

| Component | Responsibility |
|-----------|---------------|
| `App` | Game logic, state management, keyboard, win/loss banners |
| `FoodItemList` | Receives `foodItemsList` via props and renders food item cards |

### Third-Party Libraries

| Library | Why |
|---------|-----|
| `react-confetti-boom` | Triggers a celebratory confetti effect on winning |
| `tailwindcss` (v4) | Utility-first CSS for rapid, consistent styling |

### Immutable State Updates

State is never mutated directly. Spread syntax ensures immutability:

```js
setGuessedLetters((prev) => [...prev, letter.toLowerCase()]);
```

### Game Reset Logic

A new random movie is picked from the dataset and all state arrays are cleared:

```js
const handleReset = () => {
  setCurrentWord(
    bollywoodMovies[Math.floor(Math.random() * bollywoodMovies.length)]
  );
  setGuessedLetters([]);
  setWrongGuessedLetters([]);
};
```

---

## 🛠️ Tech Stack

- **React 19** — UI library
- **Vite 8** — Lightning-fast dev server & bundler
- **Tailwind CSS 4** — Utility-first styling
- **react-confetti-boom** — Win celebration FX
- **ESLint** — Code quality

---

## 📂 Project Structure

```
guess_the_word/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx            # Entry point
│   ├── App.jsx             # Core game logic & UI
│   ├── index.css            # Tailwind import & body styles
│   └── components/
│       └── FooditemList.jsx # Food items display component
└── utility/
    ├── data.js             # 90+ Bollywood movie names
    └── foodItemList.js     # 10 food items with color config
```

---

## ⚡ Getting Started

```bash
# Clone the repo
git clone https://github.com/abhay0480-eng/guessTheWord_Game.git

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

## 📸 Game Flow

1. A hidden Bollywood movie name is shown as blanks (`__`).
2. Click letter buttons (A–Z) to guess.
3. ✅ Correct guess → letter revealed (button turns **green**).
4. ❌ Wrong guess → a food item fades out (button turns **red**).
5. 🏆 Guess all letters → **You Win** + confetti!
6. 💀 10 wrong guesses → **You Lose** + answer revealed in red.
7. Hit **New Game** to play again with a random movie.
