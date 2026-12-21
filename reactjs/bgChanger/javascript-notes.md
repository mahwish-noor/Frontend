
# React.js Complete Notes

## 1. Introduction to React.js

**What is React?**

React is an open-source JavaScript library developed by Meta for building user interfaces.

### Why use React?

- Component-based architecture.
- Reusable UI components.
- Virtual DOM.
- Efficient UI updates.
- One-way data flow.

**Important:** React is a JavaScript library, not a complete framework.

---

## 2. Creating a React Project

### Step 1: Navigate to the directory

```bash
cd D:\Frontend_Prep\reactjs
```

### Step 2: Create a project using Vite

```bash
npm create vite@latest my-react-app (project name)
```

### Step 3: Navigate into the project

```bash
cd my-react-app
```

### Step 4: Install dependencies

```bash
npm install
```

### Step 5: Start the development server

```bash
npm run dev
```

---

## 3. Important React Concepts

### useState Hook

**Definition:** `useState` is a React Hook used to manage state inside functional components.

**Syntax:**

```jsx
const [count, setCount] = useState(0);
```

**Example:**

```jsx
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <>
            <h1>{count}</h1>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </>
    );
}

export default Counter;
```

> **Remember:** Never modify React state directly.

---

## 4. My Learning Checklist

- [ ] JSX
- [ ] Components
- [ ] Props
- [ ] State
- [ ] useState
- [ ] useEffect
- [ ] useRef
- [ ] useContext
- [ ] API Integration
- [ ] React Router

**Learning approach:** Understand → Practise → Build → Debug → Revise.
