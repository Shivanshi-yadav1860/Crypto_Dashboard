# 🚀 CryptoKit - Advanced Crypto Dashboard

A modern, feature-rich cryptocurrency dashboard built with **React**, **Vite**, and **Recharts**. Perfect for crypto traders who need real-time market data, portfolio tracking, and order management all in one place.

![CryptoKit Dashboard](https://img.shields.io/badge/version-1.0.0-blue)
![React](https://img.shields.io/badge/React-19.1.1-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-7.1.7-purple?logo=vite)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2.2-blue?logo=tailwindcss)

## ✨ Features

### 📊 **Interactive Charts & Analytics**
- **Price Trends** - Line charts showing 6-month price history
- **Portfolio Distribution** - Pie charts visualizing asset allocation
- **Trading Volume** - Bar charts for market volume analysis
- **Real-time Updates** - Live BTC/USD trading chart with price data

### 💰 **Portfolio Management**
- Portfolio overview with asset distribution
- Balance tracking and performance metrics
- Holdings analysis with percentages

### 🔄 **Advanced Trading**
- Order placement form with Buy/Sell functionality
- Real-time order confirmation with notifications
- Order history table with status tracking
- Price calculation with live total amounts

### 👤 **User Management**
- Fully editable user profile
- Profile picture customization
- Bio and contact information management
- Personal dashboard

### 📈 **Market Data**
- Live market listings
- Volume and price change tracking
- Searchable coin database
- Color-coded performance indicators

### 🎯 **Additional Features**
- Alert management system
- Order tracking
- Settings customization
- Beautiful dark theme with gradient backgrounds
- Responsive design for all devices

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: Tailwind CSS 4.2.2
- **Charts**: Recharts
- **State Management**: React Hooks

## 📦 Installation

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/Crypto-Dashboard.git
cd Crypto-Dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🚀 Usage

### Development
```bash
npm run dev
```
Opens the app at `http://localhost:5173`

### Production Build
```bash
npm run build
npm run preview
```

### Linting
```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── Components/
│   ├── charts/
│   │   ├── PriceChart.jsx      # Line chart for price trends
│   │   ├── PortfolioChart.jsx  # Pie chart for portfolio
│   │   └── VolumeChart.jsx     # Bar chart for volumes
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── CoinIcon.jsx
│   │   ├── PageHeader.jsx
│   │   └── StatCard.jsx
│   └── layout/
│       ├── Sidebar.jsx         # Enhanced navigation sidebar
│       └── Topbar.jsx          # Top navigation bar
├── data/
│   └── mockData.js             # Mock cryptocurrency data
├── pages/
│   ├── Dashboard.jsx           # Main dashboard with charts
│   ├── Markets.jsx             # Market data and volume chart
│   ├── Wallet.jsx              # Wallet management
│   ├── Trade.jsx               # Trading interface with chart
│   ├── Orders.jsx              # Order management
│   ├── Portfolio.jsx           # Portfolio analysis
│   ├── Profile.jsx             # User profile (editable)
│   ├── Alerts.jsx              # Alert system
│   ├── Settings.jsx            # Settings page
│   └── SignIn.jsx              # Login page
├── App.jsx
├── main.jsx
└── index.css                   # Global styles with animations
```

## 🎨 Features in Detail

### Dashboard Page
- 4 stat cards with portfolio metrics
- Price trends chart (6 months)
- Portfolio distribution pie chart
- Trading volume bar chart
- Live market data table

### Trade Page
- Real-time BTC/USD price chart
- Order placement form (Buy/Sell)
- Order total calculation
- Recent orders history table
- Confirmation notifications

### Portfolio Page
- Portfolio allocation pie chart
- Historical price trends
- Asset distribution visualization

### Markets Page
- Searchable coin listings
- Trading volume visualization
- Live price data
- Performance indicators

### Profile Page
- View mode with profile information
- Edit mode with form fields
- Editable fields:
  - Full Name
  - Title/Role
  - Email
  - Phone
  - Location
  - Bio
  - Avatar

## 🎯 Navigation

The sidebar provides quick access to:
- 📊 Dashboard
- 📈 Markets
- 💰 Wallet
- 🔄 Trade
- 📋 Orders
- 🎯 Portfolio
- 👤 Profile
- 🔔 Alerts
- ⚙️ Settings

## 🌈 Design Highlights

- **Modern Dark Theme**: Professional dark gradient background
- **Smooth Animations**: Loading animations and hover effects
- **Responsive Layout**: Mobile-friendly with responsive grid
- **Interactive Charts**: Hover tooltips and zoom capabilities
- **Color-Coded Indicators**: Red for losses, green for gains
- **Gradient Effects**: Beautiful gradients on buttons and cards

## 📊 Mock Data

The app includes mock data for:
- Cryptocurrency prices and volumes
- Portfolio holdings and assets
- Price history (6 months)
- Market alerts
- Trading orders

## 🔄 Real-Time Updates

- Order placement with live confirmation
- Profile updates with immediate reflection
- Trade notifications with success/error alerts

## 🚀 Future Enhancements

- [ ] Real API integration with live market data
- [ ] User authentication system
- [ ] Backend database for order history
- [ ] WebSocket support for real-time updates
- [ ] Advanced trading strategies
- [ ] Push notifications
- [ ] Mobile app version

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, please open an issue on GitHub or contact the development team.

## 🙏 Acknowledgments

- React and Vite teams for excellent tools
- Recharts for beautiful charting library
- Tailwind CSS for utility-first styling

---

**Made with ❤️ for crypto enthusiasts**
