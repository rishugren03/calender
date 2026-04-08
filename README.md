# Interactive Wall Calendar Component

A premium, highly interactive React/Next.js calendar component designed to emulate a physical wall calendar aesthetic. Built with Next.js 14, TypeScript, and Framer Motion.

## ✨ Features

- **Wall Calendar Aesthetic**: Features a physical-inspired design with a top hero image, diagonal wave overlays, and a detailed spiral binding.
- **Monthly Hero Images**: unique, high-quality AI-generated hero images for all 12 months.
- **Day Range Selector**: Interactive range selection with clear visual states for start, end, and in-between dates, including a hover preview.
- **Integrated Notes Section**: A functional notes area with a lined-paper aesthetic, allowing per-date or per-range memos with local persistence.
- **Seasonal Themes**: Dynamic color schemes that automatically transition based on the current season (Winter, Spring, Summer, Autumn).
- **Page-Flip Animations**: Smooth 3D page-flip transitions between months using Framer Motion.
- **Fully Responsive**: Flawless layout transitions from desktop (side-by-side) to mobile (stacked vertical).
- **Dark Mode Support**: A polished dark theme accessible via a toggle in the UI.
- **Holiday Markers**: Indicators for major US federal holidays with hover titles.
- **State Persistence**: Monthly notes are persisted using `localStorage`.

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Animations**: Framer Motion
- **Styling**: Vanilla CSS (Custom Properties / Variables)
- **Icons**: SVG (Inline)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

- `src/components`: React components (`WallCalendar`, `HeroImage`, `CalendarGrid`, etc.)
- `src/hooks`: Custom hooks for calendar logic (`useCalendar`), range selection (`useDateRange`), and notes management (`useNotes`).
- `src/utils`: Utility functions for date math, holiday calculations, and theme definitions.
- `src/types`: TypeScript interfaces.
- `src/app/globals.css`: Comprehensive design system and responsive styles.
