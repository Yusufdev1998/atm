# ATM Demo Application

A functional ATM machine demo built with React and TypeScript. This application simulates a real ATM experience with PIN validation, balance checking, deposits, and withdrawals.

## Live Preview

🌐 **[Try the ATM Demo](https://atm-eight-zeta.vercel.app/)**

## Features

- **PIN Authentication**: Secure PIN entry with validation
- **Balance Inquiry**: Check account balance
- **Deposit Funds**: Add money to your account
- **Withdraw Funds**: Remove money from your account (with insufficient funds protection)
- **Card Type Highlighting**: Visual card selection after PIN entry (randomly highlighted)
- **Persistent Data**: Data saved in browser localStorage
- **Realistic UI**: ATM-like interface with loading states and animations

## Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd atm
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Running the Application

### Development Mode

```bash
npm run dev
```

This will start the development server. Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

This serves the production build locally for testing.

## Usage

1. **Welcome Screen**: Click "Enter PIN" to begin
2. **PIN Entry**: Enter the default PIN `1234` (4-digit numeric input)
3. **Main Menu**: After successful authentication, you'll see:
   - **Deposit**: Add funds to your account
   - **Withdraw**: Remove funds from your account
   - **Balance**: View current account balance
   - **Re-Enter PIN**: Change user
   - **Exit**: Return to welcome screen

## Default Account

- **PIN**: `1234`
- **Initial Balance**: $2,500.00
- **User**: Peter Parker

## Browser Compatibility

This application works best in modern browsers:

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Technical Details

- **Framework**: React 19.1.0 with TypeScript
- **Build Tool**: Vite
- **State Management**: React Context API
- **Styling**: CSS Modules
- **Data Persistence**: Browser localStorage

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # React Context for state management
├── layout/         # Layout components
├── screens/        # Main application screens
├── services/       # API and data services
├── types/          # TypeScript type definitions
└── assets/         # Images and static assets
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Technologies

- **React Hooks**: useState, useEffect, useContext, useRef
- **TypeScript Enums**: For type-safe constants
- **CSS Modules**: Scoped styling
- **LocalStorage API**: Data persistence
