const navItems = [
  { name: "dashboard", icon: "📊" },
  { name: "markets", icon: "📈" },
  { name: "wallet", icon: "💰" },
  { name: "trade", icon: "🔄" },
  { name: "orders", icon: "📋" },
  { name: "portfolio", icon: "🎯" },
  { name: "profile", icon: "👤" },
  { name: "alerts", icon: "🔔" },
  { name: "settings", icon: "⚙️" },
];

const Sidebar = ({ route, setRoute }) => {
  return (
    <aside className="w-64 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border-r border-slate-800 min-h-screen p-4 hidden md:flex flex-col shadow-2xl">
      {/* Logo Section */}
      <div className="mb-8">
        <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 shadow-lg">
          <span className="text-2xl">🚀</span>
          <span className="text-xl font-bold text-white">CryptoKit</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 space-y-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-4 mb-3">Main Menu</p>
        
        {navItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setRoute(item.name)}
            className={`w-full text-left px-4 py-3 rounded-lg capitalize transition-all duration-300 flex items-center gap-3 group ${
              route === item.name
                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg shadow-blue-600/50"
                : "text-slate-300 hover:bg-slate-800/50 hover:text-white"
            }`}
          >
            <span className="text-lg group-hover:scale-110 transition-transform">{item.icon}</span>
            <span className="font-medium">{item.name}</span>
            {route === item.name && (
              <span className="ml-auto w-2 h-2 rounded-full bg-white shadow-lg"></span>
            )}
          </button>
        ))}
      </nav>

      {/* Bottom Section - Sign Out */}
      <div className="pt-4 border-t border-slate-800">
        <button
          onClick={() => setRoute("signin")}
          className="w-full text-left px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-800/50 hover:text-white transition-all duration-300 flex items-center gap-3 group"
        >
          <span className="text-lg group-hover:scale-110 transition-transform">🚪</span>
          <span className="font-medium">Sign Out</span>
        </button>
      </div>

      {/* Footer Stats */}
      <div className="mt-4 p-3 rounded-lg bg-slate-800/30 border border-slate-700">
        <p className="text-xs text-slate-400 text-center">
          <span className="text-green-400 font-semibold">●</span> Online
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;