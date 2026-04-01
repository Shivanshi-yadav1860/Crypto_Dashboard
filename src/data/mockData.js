export const COINS = [
  { sym: "ETH", name: "Ethereum", price: 0.02309756, vol: 427563, change: 1.91, color: "bg-blue-500" },
  { sym: "XRP", name: "Ripple", price: 0.00002205, vol: 132691, change: 0.64, color: "bg-sky-500" },
  { sym: "ETC", name: "Eth Classic", price: 0.00077779, vol: 32982, change: -6.71, color: "bg-green-600" },
  { sym: "LTC", name: "Litecoin", price: 0.00485685, vol: 31268, change: 1.88, color: "bg-gray-400" },
];

export const HOLDINGS = [
  { sym: "BTC", name: "Bitcoin", amount: 1.2, val: 27692, pct: 52, color: "bg-orange-500" },
  { sym: "ETH", name: "Ethereum", amount: 5.32, val: 13282, pct: 25, color: "bg-blue-500" },
  { sym: "LTC", name: "Litecoin", amount: 85, val: 8007, pct: 15, color: "bg-gray-400" },
  { sym: "XMR", name: "Monero", amount: 26, val: 4271, pct: 8, color: "bg-orange-600" },
];

export const ALERTS_DATA = [
  { title: "BTC Price Alert", desc: "Bitcoin crossed $23,000.", time: "30m ago" },
  { title: "ETH Flash Crash", desc: "ETH dropped 6.71% in the last hour.", time: "2h ago" },
  { title: "SC Moon Alert", desc: "Siacoin surged +13.04%.", time: "5h ago" },
];

export const PRICE_HISTORY = [
  { date: "Jan", BTC: 19200, ETH: 1100, LTC: 85 },
  { date: "Feb", BTC: 21500, ETH: 1420, LTC: 95 },
  { date: "Mar", BTC: 20800, ETH: 1280, LTC: 88 },
  { date: "Apr", BTC: 23000, ETH: 1650, LTC: 105 },
  { date: "May", BTC: 25600, ETH: 1820, LTC: 112 },
  { date: "Jun", BTC: 24200, ETH: 1590, LTC: 98 },
];

export const VOLUME_DATA = [
  { name: "ETH", volume: 427563, fill: "#3b82f6" },
  { name: "XRP", volume: 132691, fill: "#0ea5e9" },
  { name: "ETC", volume: 32982, fill: "#16a34a" },
  { name: "LTC", volume: 31268, fill: "#9ca3af" },
];