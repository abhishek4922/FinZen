# Personal Finance Management Website

A modern, full-stack personal finance management platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🎯 Core Modules

- **Budget Tracker**: Set category-wise budgets, track spending in real-time, and get alerts at 80% and 100% thresholds
- **Expense Analyzer**: Visualize spending with interactive charts, get AI-powered insights, and import expenses via CSV
- **Subscription Manager**: Track recurring subscriptions, get renewal reminders, and analyze monthly/yearly costs

### ✨ Additional Features

- Beautiful, responsive UI with light/dark mode
- Real-time dashboard with financial overview
- Smart spending insights and recommendations
- Secure authentication
- Local data storage (easily migrable to database)

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Charts**: Recharts
- **Icons**: Lucide React
- **Storage**: localStorage (ready for database migration)

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

This project is optimized for Vercel deployment:

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy with default settings

Alternatively, use the Vercel CLI:

```bash
npm install -g vercel
vercel
```

## Project Structure

```
├── app/                    # Next.js app directory
│   ├── dashboard/         # Dashboard page
│   ├── budget/            # Budget tracker
│   ├── expenses/          # Expense analyzer
│   ├── subscriptions/     # Subscription manager
│   ├── notifications/     # Notifications
│   ├── profile/           # User profile
│   ├── settings/          # Settings
│   ├── login/             # Login page
│   └── signup/            # Signup page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   └── layout/           # Layout components
├── contexts/             # React contexts
├── lib/                  # Utility functions
│   ├── storage.ts        # Data storage layer
│   ├── analytics.ts      # Analytics engine
│   └── utils.ts          # Helper functions
└── types/                # TypeScript types
```

## Features in Detail

### Budget Tracker
- Create monthly/yearly budgets for different categories
- Visual progress bars showing budget utilization
- Automatic alerts when reaching 80% and 100% of budget
- Real-time spending tracking

### Expense Analyzer
- Add expenses with category, amount, date, and payment mode
- Interactive pie charts for category distribution
- Bar charts for top spending categories
- Smart insights identifying spending patterns
- CSV import support for bulk expenses

### Subscription Manager
- Track all recurring subscriptions
- Monthly and yearly cost summaries
- Upcoming renewal calendar
- Status management (active/cancelled)
- Renewal reminders

### Dashboard
- Overview of total expenses, budget utilization, and subscriptions
- Quick action buttons for common tasks
- Visual charts and summaries
- Real-time updates

## Data Storage

Currently uses localStorage for data persistence. The storage layer is abstracted in `lib/storage.ts`, making it easy to migrate to:
- PostgreSQL
- MongoDB
- Firebase
- Supabase
- Any other database

## Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette.

### Categories
Modify category lists in individual page files to add/remove categories.

### Features
The modular architecture makes it easy to add new features or modify existing ones.

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
