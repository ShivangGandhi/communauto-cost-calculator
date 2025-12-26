# Communauto Calculator

A React-based cost calculator for Communauto car-sharing trips that helps users determine whether to use a FLEX Pass and estimate trip costs.

## Features

- **Real-time trip timer** - Start/stop timer to track trip duration
- **Cost comparison** - Compare costs with and without FLEX Pass
- **Fuel credit tracking** - Calculate eligibility for fuel refund credits
- **Responsive design** - Works on desktop and mobile devices
- **Detailed breakdown** - View comprehensive cost analysis and billing calculations

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd communauto-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view the app in your browser.

## Usage

1. **Start a trip** - Use the floating play button to start the timer
2. **Enter trip details** - Input distance (km) and fuel refill status
3. **View cost analysis** - Compare costs with/without FLEX Pass
4. **Make informed decisions** - See which option saves money

## Technology Stack

- **React 19** with TypeScript
- **Material-UI (MUI)** for components and styling
- **React Hooks** for state management
- **Create React App** for build tooling

## Available Scripts

- `npm start` - Run development server
- `npm test` - Launch test runner
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
├── hooks/              # Custom React hooks
├── constants.ts        # Pricing and configuration constants
├── types.ts           # TypeScript type definitions
├── utils.ts           # Utility functions
└── App.tsx            # Main application component
```

## License

This project is private and not licensed for public use.