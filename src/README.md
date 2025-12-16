# SplitEase - Expense Splitter SaaS

A modern, serverless-first expense splitting application built with React and Tailwind CSS. Split expenses instantly with friends, roommates, or travel buddies without the need for authentication.

## 🎯 Project Overview

SplitEase is a production-ready expense splitting application that allows users to:

- Create expense groups without signing up
- Add members and track expenses
- Automatically calculate who owes whom
- Share groups via shareable links
- View detailed settlement summaries

## ✨ Features

### Core Functionality

- **No Authentication Required**: Create and manage groups instantly
- **Smart Expense Tracking**: Add expenses and split them equally or custom
- **Automatic Calculations**: Real-time balance updates and settlement calculations
- **Shareable Groups**: Copy and share group links with team members
- **Settlement Summary**: View optimized payment flows to settle all debts

### UI/UX Highlights

- **Mobile-First Design**: Fully responsive from 320px to 4K displays
- **Modern Aesthetics**: Warm color palette with coral, teal, and cream tones
- **Smooth Animations**: Carefully crafted micro-interactions
- **Empty States**: Thoughtful placeholders for better UX
- **Clean Typography**: Custom font pairings (Outfit + Work Sans)

## 🛠️ Tech Stack

- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.2.0
- **Styling**: Tailwind CSS 3.4.3
- **Routing**: React Router DOM 6.22.0
- **Icons**: Lucide React 0.263.1
- **State Management**: React Context API
- **Storage**: LocalStorage (simulating serverless backend)

## 📁 Project Structure

```
expense-splitter/
├── src/
│   ├── components/
│   │   ├── Button.jsx          # Reusable button with variants
│   │   ├── Card.jsx            # Card container component
│   │   ├── Input.jsx           # Form input with validation
│   │   ├── Modal.jsx           # Modal dialog component
│   │   └── Navbar.jsx          # Navigation bar
│   ├── context/
│   │   └── GroupContext.jsx    # Global state management
│   ├── hooks/
│   │   └── useClipboard.js     # Clipboard functionality
│   ├── pages/
│   │   ├── Home.jsx            # Landing page
│   │   ├── CreateGroup.jsx     # Group creation flow
│   │   ├── GroupDashboard.jsx  # Main expense tracking
│   │   └── Settlement.jsx      # Payment summary
│   ├── routes/
│   │   └── AppRoutes.jsx       # Route configuration
│   ├── utils/
│   │   └── formatCurrency.js   # Currency & calculation utilities
│   ├── App.jsx                 # Root component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn installed
- Modern web browser

### Installation

1. **Clone or extract the project**

```bash
cd expense-splitter
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Design Philosophy

### Color Palette

- **Coral** (#ff6347): Primary actions, emphasis
- **Teal** (#14b8a6): Success states, positive balances
- **Cream** (#f9c574): Warm backgrounds, accents
- **Slate Warm**: Text and neutral elements

### Typography

- **Display Font**: Outfit (headings, bold statements)
- **Body Font**: Work Sans (readable, friendly)
- **Mono Font**: JetBrains Mono (numbers, amounts)

### Animation Strategy

- Subtle entrance animations (slide-up, fade-in)
- Staggered reveals for lists
- Active state feedback (scale on click)
- 200ms transitions for smooth interactions

## 💡 Key Features Explained

### 1. Instant Group Creation

- No sign-up friction
- 2-step wizard (name → members)
- Real-time validation
- Shareable links generated automatically

### 2. Smart Expense Tracking

- Add expenses with description and amount
- Select who paid and who participated
- Automatic split calculation
- Timeline view of all expenses

### 3. Balance Calculations

- Real-time balance updates
- Visual indicators (owes/gets back)
- Per-person and total summaries
- Color-coded status badges

### 4. Settlement Optimization

- Minimized number of transactions
- Clear payment instructions
- Copy-to-clipboard functionality
- Visual flow diagram

## 🔧 Technical Details

### State Management

- **Context API**: Global group state
- **LocalStorage**: Persistent data simulation
- **Real-time Updates**: Immediate UI reflection

### Responsive Design

Breakpoints:

- Mobile: 320px - 639px
- Tablet: 640px - 1023px
- Desktop: 1024px+

### Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Experience

- Touch-optimized buttons (44px minimum)
- Swipe-friendly cards
- Bottom-sheet modals on small screens
- Optimized font sizes (16px minimum)
- No horizontal scrolling

## 🎯 Use Cases

Perfect for:

- **Roommates**: Rent, utilities, groceries
- **Travel Groups**: Hotels, flights, meals
- **Events**: Parties, weddings, celebrations
- **Work Teams**: Lunches, supplies, outings

## 🔒 Privacy & Data

- No server-side storage
- All data stored in browser LocalStorage
- No tracking or analytics
- Fully client-side application
- Data never leaves user's device

## 🚧 Future Enhancements (Backend Integration)

When adding a serverless backend:

- PostgreSQL schema ready (users, groups, expenses, members)
- RESTful API endpoints documented
- Authentication with JWT
- Real-time sync across devices
- Email/SMS notifications for settlements

## 📄 License

This is a portfolio/demo project. Feel free to use as reference or learning material.

## 🤝 Contributing

This is a demonstration project, but suggestions and improvements are welcome!

## 📞 Support

For questions or issues, please refer to the inline code documentation.

---

**Built with ❤️ for people who hate awkward money conversations**
