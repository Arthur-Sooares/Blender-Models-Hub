# Blender Models Hub - IFNMG

A modern, responsive web platform for showcasing and distributing 3D Blender models created by students of **IFNMG – Campus Januária**.

## 🚀 Overview

This project serves as an open-source repository where students can share architectural, structural, and interior design assets. It features a clean UI, category filtering, and direct download capabilities.

## 🛠 Tech Stack

*   **Core:** React 18
*   **Build Tool:** Vite
*   **Routing:** React Router DOM v6
*   **Styling:** Tailwind CSS
*   **Icons:** Lucide React
*   **Language:** TypeScript (TSX)

## 🏃‍♂️ Getting Started

This project requires **Node.js** (version 16 or higher) to compile the TypeScript and JSX files.

### 1. Install Dependencies
Open your terminal in the project folder and run:

```bash
npm install
```

### 2. Start Development Server
To start the app locally:

```bash
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## 📂 Project Structure

```text
/
├── components/       # Reusable UI components
├── pages/            # Route views
├── data.ts           # Static database of models
├── types.ts          # TypeScript interfaces
├── App.tsx           # Main layout and routing
├── index.tsx         # Entry point
├── index.html        # Main HTML file
├── package.json      # Dependencies
└── vite.config.ts    # Build configuration
```

## 🎨 Customization

### Adding New Models
1.  Open `data.ts`.
2.  Add a new object to the `models` array following the `Model` interface structure.
3.  The new model will automatically appear on the Home and Models pages.

## 📝 License

This project and the 3D models contained within are released under the **Creative Commons Attribution 4.0 International (CC BY 4.0)** license.
