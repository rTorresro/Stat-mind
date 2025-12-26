# StatMind Frontend

A beautiful, modern React frontend for the StatMind MVP prediction system.

## Features

- 🎨 **Modern UI** - Built with React, TypeScript, and Tailwind CSS
- 📤 **CSV Upload** - Drag-and-drop file upload with visual feedback
- 🎚️ **Interactive Controls** - Sliders and inputs for weight configuration
- 📊 **Beautiful Leaderboard** - Responsive table with z-score visualizations
- ⚡ **Fast & Responsive** - Built with Vite for optimal performance

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file (optional, defaults to `http://localhost:8000`):
```bash
VITE_API_URL=http://localhost:8000
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port Vite assigns).

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

## Project Structure

```
src/
  ├── components/       # React components
  │   ├── FileUpload.tsx
  │   ├── WeightControls.tsx
  │   └── Leaderboard.tsx
  ├── services/         # API service layer
  │   └── api.ts
  ├── App.tsx          # Main app component
  ├── main.tsx         # Entry point
  └── index.css        # Global styles with Tailwind
```

## Usage

1. Start the backend server (see backend README)
2. Start the frontend: `npm run dev`
3. Upload a CSV file with player statistics
4. Configure MVP weights using the sliders
5. Click "Predict MVP Rankings" to see results
