# React State

A hands-on demo project for learning React state management. It covers two core patterns:

- **Local state** — a simple counter where state lives inside a single component
- **Lifted state** — a product list where state lives in a parent component and is shared between a form (writes) and a list (reads)

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
src/
  App.jsx           # Root component — holds lifted products state
  components/
    Counter.jsx     # Self-contained counter (local state)
    ProductForm.jsx # Form that calls back to App when a product is added
    ProductList.jsx # Renders the product list, calls back on delete
```

## Key Concepts

| Concept | Where to look |
|---|---|
| `useState` | `Counter.jsx` — simplest possible example |
| State object (multiple fields) | `ProductForm.jsx` — one state object for all inputs |
| Lifting state up | `App.jsx` — `products` state shared between form and list |
| Immutable updates (spread) | `App.jsx` — `handleAddProduct` and `handleDelete` |
| Callback props | `ProductForm` receives `onAdd`, `ProductList` receives `onDelete` |

---

## Exercises

Work through these one at a time. Each exercise is self-contained and points you to the right file.

---

### Exercise 1 — Add a "Step" control to the Counter

**File:** `src/components/Counter.jsx`

Right now the counter always increments and decrements by 1. Add a number input that lets the user choose the step size (e.g. 5, 10).

- Add a new `useState` for `step`, initialized to `1`
- Render an `<input type="number">` that updates `step` when changed
- Change the `+` and `−` buttons to add/subtract `step` instead of `1`

---

### Exercise 2 — Show "Out of Stock" in the product list

**File:** `src/components/ProductList.jsx`

Products have a `stockQuantity` field. When it is `0`, show a red "Out of Stock" badge next to the product name instead of showing `Stock: 0`.

- Inside the `.map()`, check `product.stockQuantity === 0`
- Render a `<span>` with red styling for out-of-stock products
- Leave the normal `Stock: {n}` label for products that have stock

---

### Exercise 3 — Prevent the counter from going below zero

**File:** `src/components/Counter.jsx`

Add a rule: the count should never go below `0`.

- In the `−` button's `onClick`, only call `setCount` if `count > 0`
- Bonus: disable the `−` button visually when `count === 0` using the `disabled` prop

---

### Exercise 4 — Add a "Category" field to the product form

**Files:** `src/components/ProductForm.jsx`, `src/components/ProductList.jsx`, `src/App.jsx`

Add a fourth field — `category` — to the product form (e.g. "Electronics", "Accessories").

1. In `ProductForm.jsx`, add `category: ''` to `emptyForm` and add a new `<input>` for it
2. In `handleSubmit`, include `category` in the object passed to `onAdd`
3. In `ProductList.jsx`, display the category next to the product name
4. In `App.jsx`, add a `category` field to the two seed products

---

### Exercise 5 — Show a product count summary

**File:** `src/App.jsx`

Above the product list, show a short summary line like:

> 3 products — 12 items in stock

- Use `products.length` for the product count
- Use `products.reduce(...)` to sum up all `stockQuantity` values
- Render the summary between `<ProductForm>` and `<ProductList>`
