import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import Card from "../common/Card";

const PriceChart = ({ data }) => {
  return (
    <Card className="w-full">
      <h3 className="text-lg font-semibold mb-4">Price Trends (6 Months)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip 
            formatter={(value) => `$${value.toLocaleString()}`}
            contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
          />
          <Legend />
          <Line type="monotone" dataKey="BTC" stroke="#f97316" strokeWidth={2} name="Bitcoin" />
          <Line type="monotone" dataKey="ETH" stroke="#3b82f6" strokeWidth={2} name="Ethereum" />
          <Line type="monotone" dataKey="LTC" stroke="#9ca3af" strokeWidth={2} name="Litecoin" />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default PriceChart;
