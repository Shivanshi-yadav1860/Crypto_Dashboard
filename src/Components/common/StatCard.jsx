import Card from "./Card";

const StatCard = ({ label, value, sub, change }) => {
  const positive = change?.includes("+");

  return (
    <Card>
      <p className="text-xs uppercase tracking-wide text-slate-400 mb-2">{label}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
      <p className="text-sm text-slate-400 mt-1">{sub}</p>
      <span
        className={`inline-block mt-3 text-xs px-2 py-1 rounded ${
          positive ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"
        }`}
      >
        {change}
      </span>
    </Card>
  );
};

export default StatCard;