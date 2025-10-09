# HERO.IO - App Store Platform

## 📱 Description

HERO.IO is a modern, responsive web application that serves as an app store platform where users can browse, search, and install various mobile applications. The platform provides a seamless experience for discovering trending apps, viewing detailed app information with interactive charts, and managing installed applications.

## ✨ Key Features

- **Responsive Design**: Optimized for all devices (desktop, tablet, mobile)
- **App Discovery**: Browse trending apps and explore the complete app catalog
- **Advanced Search**: Real-time search functionality with case-insensitive filtering
- **Smart Sorting**: Sort apps by download count (High-Low, Low-High)
- **App Details**: Comprehensive app information with interactive review charts
- **Installation Management**: Install/uninstall apps with localStorage persistence
- **Smooth Animations**: Loading animations and smooth page transitions
- **Interactive Charts**: Visual representation of app ratings using Recharts
- **Toast Notifications**: User feedback for actions like install/uninstall

## 🛠️ Technologies Used

### Frontend Framework
- **React 18** - Modern JavaScript library for building user interfaces
- **React Router DOM** - Client-side routing for single-page application

### Styling & UI
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **Custom CSS Animations** - Smooth transitions and loading effects

### Data Visualization
- **Recharts** - Composable charting library for React applications

### State Management & Storage
- **React Hooks** - useState, useEffect, custom hooks for state management
- **LocalStorage** - Persistent storage for installed apps

### User Experience
- **React Hot Toast** - Beautiful toast notifications
- **Loading Animations** - Enhanced user experience with smooth transitions

### Development Tools
- **Vite** - Fast build tool and development server
- **ESLint** - Code linting for maintaining code quality

### Assets & Icons
- **Custom Icons** - Rating, download, and review icons
- **WebP Images** - Optimized app images for better performance

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd assignment-8
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AppCard.jsx     # App card component
│   ├── Header.jsx      # Navigation header
│   ├── Footer.jsx      # Footer component
│   ├── Layout.jsx      # Main layout wrapper
│   ├── Loader.jsx      # Loading animation
│   └── PageWrapper.jsx # Page transition wrapper
├── pages/              # Page components
│   ├── Home.jsx        # Homepage with hero and trending apps
│   ├── Apps.jsx        # All apps page with search and filter
│   ├── AppDetails.jsx  # Individual app details page
│   ├── Installation.jsx # Installed apps management
│   └── ErrorPage.jsx   # 404 error page
├── data/               # Static data
│   └── apps.js         # App data with 20+ applications
├── hooks/              # Custom React hooks
│   └── usePageLoader.js # Page loading logic
├── assets/             # Images and icons
└── styles/             # CSS files
```

## 🎯 Core Functionality

### Home Page
- Hero section with call-to-action buttons
- Statistics showcase
- Trending apps grid (8 apps)
- Responsive design for all screen sizes

### Apps Page
- Complete app catalog display
- Real-time search functionality
- Sort by downloads (High-Low, Low-High)
- Loading animations during search/sort operations

### App Details Page
- Comprehensive app information
- Interactive rating chart using Recharts
- Install/Uninstall functionality
- App description with 200+ words
- Loading states with smooth transitions

### Installation Page
- View all installed apps
- Uninstall functionality
- Empty state when no apps installed
- Persistent storage using localStorage

## 🎨 Design Features

- **Modern UI**: Clean, professional design with consistent spacing
- **Smooth Animations**: Fade-in effects, hover animations, and loading transitions
- **Responsive Layout**: Mobile-first approach with breakpoint optimization
- **Interactive Elements**: Hover effects, button states, and visual feedback
- **Accessibility**: Focus states and semantic HTML structure

## 📊 Data Management

- **20+ App Dataset**: Comprehensive app information including ratings, downloads, reviews
- **LocalStorage Integration**: Persistent installation state across sessions
- **Real-time Filtering**: Instant search results without page refresh
- **Dynamic Sorting**: Client-side sorting for optimal performance

## 🔧 Performance Optimizations

- **Lazy Loading**: Optimized component loading
- **Image Optimization**: WebP format for faster loading
- **Smooth Transitions**: CSS animations for better user experience
- **Efficient State Management**: Minimal re-renders with proper hook usage

---

**Built with ❤️ using React and modern web technologies**