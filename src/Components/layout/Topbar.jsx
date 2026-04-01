import Button from "../common/Button";


const Topbar = ({ route, setRoute }) => {
  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900 px-6 flex items-center justify-between">
      <h2 className="capitalize text-slate-300 font-semibold">{route}</h2>

      <div className="flex items-center gap-3">
        <Button onClick={() => setRoute("alerts")}>Alerts</Button>
        <Button className="bg-blue-600 border-blue-600 hover:bg-blue-500" onClick={() => setRoute("trade")}>
          + New Trade
        </Button>
        <div className="w-9 h-9 rounded-full bg-purple-500 flex items-center justify-center font-bold">
          JOY
        </div>
      </div>
    </header>
  );
};

export default Topbar;