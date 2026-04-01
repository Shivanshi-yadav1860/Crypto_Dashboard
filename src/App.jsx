import { useEffect, useState } from "react";
import Sidebar from "./Components/layout/Sidebar";
import Topbar from "./Components/layout/Topbar";
import Dashboard from "./pages/Dashboard";
import Markets from "./pages/Markets";
import Wallet from "./pages/Wallet";
import Trade from "./pages/Trade";
import Orders from "./pages/Orders";
import Portfolio from "./pages/Portfolio";
import Profile from "./pages/Profile";
import AlertsPage from "./pages/AlertsPage";
import Settings from "./pages/Settings";
import SignIn from "./pages/SignIn";
import { COINS } from "./data/mockData";

export default function App() {
  const [route, setRoute] = useState("dashboard");
  const [coins, setCoins] = useState(COINS);

  useEffect(() => {
    const interval = setInterval(() => {
      setCoins((prev) =>
        prev.map((coin) => ({
          ...coin,
          price: coin.price * (1 + (Math.random() - 0.5) * 0.002),
          change: coin.change + (Math.random() - 0.5) * 0.1,
        }))
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const renderPage = () => {
    switch (route) {
      case "dashboard":
        return <Dashboard coins={coins} setRoute={setRoute} />;
      case "markets":
        return <Markets coins={coins} />;
      case "wallet":
        return <Wallet />;
      case "trade":
        return <Trade />;
      case "orders":
        return <Orders />;
      case "portfolio":
        return <Portfolio />;
      case "profile":
        return <Profile />;
      case "alerts":
        return <AlertsPage />;
      case "settings":
        return <Settings />;
      case "signin":
        return <SignIn setRoute={setRoute} />;
      default:
        return <Dashboard coins={coins} setRoute={setRoute} />;
    }
  };

  if (route === "signin") {
    return <SignIn setRoute={setRoute} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-white">
      <Sidebar route={route} setRoute={setRoute} />

      <div className="flex-1 flex flex-col">
        <Topbar route={route} setRoute={setRoute} />
        {renderPage()}
      </div>
    </div>
  );
}