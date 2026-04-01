import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import Card from "../common/Card";

const VolumeChart = ({ data }) => {
  return (
    <Card className="w-full">
      <h3 className="text-lg font-semibold mb-4">Trading Volume by Coin</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip 
            formatter={(value) => value.toLocaleString()}
            contentStyle={{ backgroundColor: "#1e293b", border: "1px solid #475569" }}
          />
          <Legend />
          <Bar dataKey="volume" fill="#3b82f6" name="Volume" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default VolumeChart;
