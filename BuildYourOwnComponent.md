# Star Rating Component — Step-by-Step Guide

In this exercise you will build an interactive 5-star rating component using React and the `react-icons` library. By the end, clicking a star will highlight all stars up to that point and display the current rating as text.

This example is taken from the wonderful book https://www.amazon.com.au/Learning-React-2e-Eve-Porcello/dp/1492051721 . This book is highly recommended if you are going to be doing a lot of React work.

---

## Prerequisites

- Node.js (v18 or later) installed
- A terminal / command prompt
- A code editor (VS Code recommended)

---

## Step 1 — Scaffold a new React project with Vite

Open your terminal and run:

```bash
npm create vite@latest starrating -- --template react
cd starrating
npm install
```

This creates a new React project using Vite as the build tool and installs the default dependencies.

---

## Step 2 — Install react-icons

While still inside the project folder, run:

```bash
npm install react-icons
```

`react-icons` bundles thousands of icons (FontAwesome, Material Design, etc.) as individual React components. You only import what you use, so bundle size stays small.

---

## Step 3 — Start the development server

```bash
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`). You should see the default Vite + React starter page. Leave the server running — it will hot-reload every time you save a file.

---

## Step 4 — Clean up App.jsx

Open `src/App.jsx` and replace everything in the file with the following bare-minimum shell:

```jsx
import { useState } from 'react'
import './App.css'

function App() {
  return (
    <div>
      <h1>Star Rating</h1>
    </div>
  )
}

export default App
```

Save the file. The browser should now show just the heading "Star Rating".

---

## Step 5 — Import the star icon

At the top of `src/App.jsx`, add this import line after the existing imports:

```jsx
import { FaStar } from "react-icons/fa"
```

`FaStar` is the FontAwesome solid star icon. `react-icons/fa` is the FontAwesome sub-package within `react-icons`.

---

## Step 6 — Build the `Star` component

A `Star` is a single clickable icon. It receives two props:

| Prop | Type | Default | Purpose |
|---|---|---|---|
| `selected` | boolean | `false` | Whether this star is highlighted |
| `onSelected` | function | no-op | Called when the star is clicked |

Add this component to `src/App.jsx`, **above** the `App` function:

```jsx
const Star = ({ selected = false, onSelected = f => f }) => {
  return (
    <FaStar color={selected ? "red" : "grey"} onClick={onSelected} />
  )
}
```

**What is happening here?**
- `FaStar` renders the star SVG icon.
- The `color` prop changes between `"red"` (selected) and `"grey"` (not selected) using a ternary expression.
- `onClick={onSelected}` wires the icon's click event to the callback passed in by the parent.

---

## Step 7 — Create a helper to build an array

The rating component needs to render N stars in a row. Add this one-liner **above** the `StarRating` component you are about to write:

```jsx
const createArray = length => [...Array(length)]
```

`Array(length)` creates a sparse array of `length` slots. The spread into `[...]` converts it into a dense array so `.map()` works correctly.

---

## Step 8 — Build the `StarRating` component

This component manages the selected count in state and renders a row of `Star` components. Add it **above** the `App` function:

```jsx
const StarRating = ({ style = {}, totalStars = 5 }) => {
  const [selectedStars, setSelectedStars] = useState(3)

  return (
    <div style={{ padding: "5px", ...style }}>
      {createArray(totalStars).map((n, i) =>
        <Star
          key={i}
          selected={selectedStars > i}
          onSelected={() => setSelectedStars(i + 1)}
        />
      )}
      <p>{selectedStars} of {totalStars} stars</p>
    </div>
  )
}
```

**What is happening here?**

- `totalStars` controls how many stars are rendered (defaults to 5).
- `selectedStars` is the count of highlighted stars, stored in state and initialized to `3`.
- `createArray(totalStars).map((n, i) => ...)` loops over each star position by index `i`.
- `selected={selectedStars > i}` — if the current index is less than the selected count, the star is red. For example, with `selectedStars = 3`, stars at index 0, 1, and 2 are red; 3 and 4 are grey.
- `onSelected={() => setSelectedStars(i + 1)}` — clicking star at index `i` sets the rating to `i + 1` (1-based).
- The `<p>` tag displays the rating as human-readable text.

---

## Step 9 — Render `StarRating` in `App`

Update the `App` function to render your new component:

```jsx
function App() {
  return (
    <StarRating />
  )
}
```

---

## Step 10 — Check the final file

Your completed `src/App.jsx` should look exactly like this:

```jsx
import { useState } from 'react'
import './App.css'
import { FaStar } from "react-icons/fa"

const Star = ({ selected = false, onSelected = f => f }) => {
  return (
    <FaStar color={selected ? "red" : "grey"} onClick={onSelected} />
  )
}

const createArray = length => [...Array(length)]

const StarRating = ({ style = {}, totalStars = 5 }) => {
  const [selectedStars, setSelectedStars] = useState(3)

  return (
    <div style={{ padding: "5px", ...style }}>
      {createArray(totalStars).map((n, i) =>
        <Star
          key={i}
          selected={selectedStars > i}
          onSelected={() => setSelectedStars(i + 1)}
        />
      )}
      <p>{selectedStars} of {totalStars} stars</p>
    </div>
  )
}

function App() {
  return (
    <StarRating />
  )
}

export default App
```

---

## Step 11 — Try it in the browser

Go back to the browser. You should see 5 stars — the first 3 red, the last 2 grey — and the text **"3 of 5 stars"**. Click any star to change the rating.

---

## Stretch goals

Once everything works, try these on your own:

1. **Change the default rating** — initialize `useState` to a different number and observe the effect.
2. **Change the total stars** — render `<StarRating totalStars={10} />` and see what happens.
3. **Change the colors** — swap `"red"` and `"grey"` for other color values (e.g., `"gold"`, `"#ccc"`).
4. **Add a reset button** — add a `<button>` that calls `setSelectedStars(0)` to clear the rating.
5. **Use a different icon** — explore `react-icons` and swap `FaStar` for a different icon (e.g., `FaHeart` from `react-icons/fa`).
