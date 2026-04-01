import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from "recharts";
import Card from "../common/Card";

const PortfolioChart = ({ data }) => {
  const chartData = data.map((item) => ({
    name: item.sym,
    value: item.val,
  }));

  const COLORS = ["#f97316", "#3b82f6", "#9ca3af", "#ea580c"];

  return (
    <Card className="w-full">
      <h3 className="text-lg font-semibold mb-4">Portfolio Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: $${(value / 1000).toFixed(1)}k`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  );
};

export default PortfolioChart;
