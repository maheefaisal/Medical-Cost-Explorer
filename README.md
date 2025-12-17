# Medical Cost Explorer 🏥

A playful and interactive web application to explore medical cost data, featuring a clean Google Material-inspired design.

## 🌟 Features

- **Interactive Dashboard** (`/dashboard`): Visualize data with dynamic charts.
  - **Scatter Plot**: Compare BMI vs. Charges.
  - **Bar Chart**: Analyze average costs by region.
  - **Smart Filters**: Slice data by Age, Smoker Status, and Region.
- **Gamification** (`/game`): Test your intuition with the "Guess the Cost" game.
- **Material Design**: Elegant UI using Google's official color palette and polished aesthetics.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📂 Project Structure

```
.
├── app/                  # Next.js App Router pages
│   ├── dashboard/        # Dashboard view
│   ├── game/             # Game view
│   └── page.tsx          # Home page
├── components/           # React Components
│   ├── charts/           # Recharts wrappers
│   ├── game/             # Game logic components
│   ├── layout/           # Navbar and Layouts
│   └── ui/               # Reusable UI elements (Button, Card, Badge)
├── data/                 # Mock data generator
└── tailwind.config.ts    # Theme configuration
```

## 🎨 Design System

The project uses a custom Tailwind theme based on Google's Brand setup:
- **Blue** (`#4285F4`): Primary actions and headers.
- **Red** (`#EA4335`): Alerts and high-intensity data.
- **Yellow** (`#FBBC05`): Highlights.
- **Green** (`#34A853`): Success states and healthy metrics.

---
Built with ❤️ for data exploration.
