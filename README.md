
# Frontend Development – Learning Repository

A collection of my frontend development learning journey, practice exercises, and projects built using HTML, CSS, JavaScript, React.js, and other frontend technologies.

This repository documents my progress as I strengthen my frontend development skills and transition towards the MERN Stack.

---

## Repository Structure

```text
Frontend_Prep/
│
├── html/
│
├── css/
│
├── js/
│
├── portfolio/
│
└── reactjs/
    │
    ├── bgChanger/
    │
    ├── counter-project/
    │
    ├── react-app/
    │
    └── tailwindprops/
│
├── .gitignore
└── README.md
```

---

## Tech Stack

- HTML5
- CSS3
- JavaScript (ES6+)
- React.js
- Tailwind CSS
- Vite
- Git & GitHub
- Node.js
- npm

---

## Prerequisites

Before running any React project, make sure the following tools are installed on your system.

### 1. Node.js and npm

Download and install Node.js:

https://nodejs.org/

Verify the installation:

```bash
node -v
npm -v
```

### 2. Git

Download Git:

https://git-scm.com/downloads

Verify the installation:

```bash
git --version
```

### 3. Visual Studio Code

Download:

https://code.visualstudio.com/

---

## Getting Started

Follow these steps to download and run the projects on your local system.

### Step 1: Clone the Repository

Open your terminal and navigate to the directory where you want to store the repository.

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Repository

```bash
cd Frontend_Prep
```

### Step 3: Navigate to the Desired Project

For example, to run the React background color changer:

```bash
cd reactjs/bgChanger
```

### Step 4: Install Dependencies

The `node_modules` directory is intentionally excluded from this repository to avoid uploading unnecessary dependency files.

Install the required dependencies using:

```bash
npm install
```

This command reads the `package.json` and `package-lock.json` files and installs the required packages locally.

It automatically generates the `node_modules` directory.

### Step 5: Start the Development Server

```bash
npm run dev
```

Once the development server starts, open the local URL displayed in your terminal.

For example:

```text
http://localhost:5173/
```

Your React application should now be running!

---

## Running Other React Projects

To run another React project, navigate to its respective directory and install its dependencies.

For example:

### Counter Project

```bash
cd D:\Frontend_Prep\reactjs\counter-project
npm install
npm run dev
```

### Tailwind Props

```bash
cd D:\Frontend_Prep\reactjs\tailwindprops
npm install
npm run dev
```

### Background Color Changer

```bash
cd D:\Frontend_Prep\reactjs\bgChanger
npm install
npm run dev
```

**Note:** Dependencies must be installed separately for each project.

---

## Important npm Commands

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies |
| `npm ci` | Installs dependencies from the lockfile |
| `npm run dev` | Starts the development server |
| `npm run build` | Generates a production build |
| `npm run preview` | Previews the production build |
| `npm install package-name` | Installs an additional package |
| `npm uninstall package-name` | Removes an installed package |

---

## Git and GitHub

This repository uses Git for version control and GitHub for source code management.

### Basic Git Commands

```bash
# Check repository status
git status

# Stage changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push changes to GitHub
git push origin main

# Pull latest changes
git pull origin main
```

### .gitignore

The repository contains a root-level `.gitignore` file to exclude unnecessary files and directories.

Some examples:

- `node_modules/`
- `dist/`
- `.vite/`
- `.env` files
- Debug logs
- Local development files

**Note:** Source code, project configuration files, `package.json`, and `package-lock.json` are maintained in GitHub. Dependencies can always be reinstalled using npm.

---

## Learning Goals

- Strengthen JavaScript fundamentals.
- Understand React components and JSX.
- Learn props, state, and React Hooks.
- Practise event handling and conditional rendering.
- Understand API integration and asynchronous JavaScript.
- Build responsive user interfaces.
- Develop reusable React components.
- Progress towards full-stack development using the MERN stack.

---

## Author

**Mahwish Noor**

GitHub: https://github.com/mahwish-noor/

LinkedIn: https://www.linkedin.com/in/mahwish-noor-220183368/

---

*Learning, practising, building, and improving every day.*
