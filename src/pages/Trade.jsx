import { useState } from "react";
import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";
import Button from "../Components/common/Button";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const Trade = () => {
  const [side, setSide] = useState("buy");
  const [amount, setAmount] = useState("");
  const [price, setPrice] = useState("");
  const [orders, setOrders] = useState([]);
  const [notification, setNotification] = useState("");

  // BTC/USD price data
  const chartData = [
    { time: "00:00", price: 23100 },
    { time: "04:00", price: 23350 },
    { time: "08:00", price: 23200 },
    { time: "12:00", price: 23600 },
    { time: "16:00", price: 23400 },
    { time: "20:00", price: 23750 },
    { time: "24:00", price: 24000 },
  ];

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (!amount || !price) {
      setNotification("❌ Please fill in all fields");
      setTimeout(() => setNotification(""), 3000);
      return;
    }

    const newOrder = {
      id: Date.now(),
      type: side.toUpperCase(),
      amount: parseFloat(amount),
      price: parseFloat(price),
      total: (parseFloat(amount) * parseFloat(price)).toFixed(2),
      timestamp: new Date().toLocaleTimeString(),
      status: "Pending",
    };

    setOrders([newOrder, ...orders]);
    setNotification(`✅ ${side.toUpperCase()} order placed: ${amount} BTC @ $${price}`);
    setAmount("");
    setPrice("");
    setTimeout(() => setNotification(""), 3000);
  };

  return (
    <div className="p-6">
      <PageHeader title="Live Trading" subtitle="Advanced order execution" />

      {notification && (
        <div className={`mb-4 p-3 rounded-lg ${notification.includes("✅") ? "bg-green-900 border border-green-600 text-green-200" : "bg-red-900 border border-red-600 text-red-200"}`}>
          {notification}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">BTC/USD Chart</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="time" />
              <YAxis domain={[23000, 24100]} />
              <Tooltip 
                formatter={(value) => `$${value}`}
                contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="#f97316" 
                strokeWidth={2}
                dot={{ fill: "#f97316", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Place Order</h3>

          <div className="flex gap-2 mb-4">
            <Button
              className={side === "buy" ? "bg-green-600 border-green-600" : ""}
              onClick={() => setSide("buy")}
            >
              Buy
            </Button>
            <Button
              className={side === "sell" ? "bg-red-600 border-red-600" : ""}
              onClick={() => setSide("sell")}
            >
              Sell
            </Button>
          </div>

          <input
            type="number"
            placeholder="Amount (BTC)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full mb-3 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
          />
          <input
            type="number"
            placeholder="Price (USD)"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full mb-3 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700"
          />
          
          {amount && price && (
            <div className="mb-3 p-2 bg-slate-800 rounded text-sm">
              <p className="text-slate-300">Total: <span className="text-white font-semibold">${(parseFloat(amount) * parseFloat(price)).toFixed(2)}</span></p>
            </div>
          )}

          <Button 
            className="w-full bg-blue-600 border-blue-600 hover:bg-blue-500"
            onClick={handlePlaceOrder}
          >
            Place Order
          </Button>
        </Card>
      </div>

      {orders.length > 0 && (
        <Card>
          <h3 className="text-lg font-semibold mb-4">Recent Orders</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="text-slate-400">
                <tr className="border-b border-slate-700">
                  <th className="text-left py-3">Type</th>
                  <th className="text-left py-3">Amount</th>
                  <th className="text-left py-3">Price</th>
                  <th className="text-left py-3">Total</th>
                  <th className="text-left py-3">Time</th>
                  <th className="text-left py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-slate-800 hover:bg-slate-800/40">
                    <td className={`py-3 font-semibold ${order.type === "BUY" ? "text-green-400" : "text-red-400"}`}>
                      {order.type}
                    </td>
                    <td>{order.amount} BTC</td>
                    <td>${order.price}</td>
                    <td>${order.total}</td>
                    <td className="text-slate-400">{order.timestamp}</td>
                    <td className="text-yellow-400">{order.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Trade;