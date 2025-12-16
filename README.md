# Blender Models Hub - IFNMG

A modern, responsive web platform for showcasing and distributing 3D Blender models created by students of **IFNMG – Campus Januária**.

## 🚀 Overview

This project serves as an open-source repository where students can share architectural, structural, and interior design assets. It features a clean UI, category filtering, and direct download capabilities.

## 🛠 Tech Stack

This project uses a **No-Build** architecture using native ES Modules.
*   **Core:** React 18 (via ESM)
*   **Routing:** React Router DOM v6 (HashRouter)
*   **Styling:** Tailwind CSS (via CDN with custom config)
*   **Icons:** Lucide React
*   **Language:** TypeScript (TSX)

**Note:** There is no `package.json` or `node_modules` required to run this in development mode. Dependencies are loaded directly from `esm.sh` via the Import Map in `index.html`.

## 🏃‍♂️ Getting Started

Because this project uses ES Modules, you cannot simply double-click `index.html` (the browser will block imports due to CORS policies). You must serve it via a local HTTP server.

### Option 1: VS Code (Recommended)
1. Install the **Live Server** extension for VS Code.
2. Open this folder in VS Code.
3. Right-click `index.html` and select **"Open with Live Server"**.

### Option 2: Terminal (Node.js)
If you have Node.js installed, you can use `serve`:

```bash
# Run directly without installing
npx serve .
```

### Option 3: Python
If you have Python installed:

```bash
# Python 3
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## 📂 Project Structure

```text
/
├── components/       # Reusable UI components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── ModelCard.tsx
│   └── ...
├── pages/           # Route views
│   ├── Home.tsx
│   ├── ModelsPage.tsx
│   └── AboutPage.tsx
├── data.ts          # Static database of models
├── types.ts         # TypeScript interfaces
├── App.tsx          # Main layout and routing
├── index.tsx        # Entry point
└── index.html       # Import maps and Tailwind config
```

## 🎨 Customization

### Adding New Models
1.  Open `data.ts`.
2.  Add a new object to the `models` array following the `Model` interface structure.
3.  The new model will automatically appear on the Home and Models pages.

### Changing Theme Colors
1.  Open `index.html`.
2.  Locate the `tailwind.config` script block.
3.  Update the hex codes in the `colors` section:

```javascript
colors: {
  brand: {
    orange: '#F5792A',
    blue: '#265787',
    dark: '#0F172A',
  }
}
```

## 📝 License

This project and the 3D models contained within are released under the **Creative Commons Attribution 4.0 International (CC BY 4.0)** license.
