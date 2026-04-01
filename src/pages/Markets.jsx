import { useState } from "react";
import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";
import CoinIcon from "../Components/common/CoinIcon";
import VolumeChart from "../Components/charts/VolumeChart";
import { VOLUME_DATA } from "../data/mockData";

const Markets = ({ coins }) => {
  const [search, setSearch] = useState("");

  const filtered = coins.filter(
    (coin) =>
      coin.sym.toLowerCase().includes(search.toLowerCase()) ||
      coin.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <PageHeader title="Markets" subtitle="Live cryptocurrency market data" />

      <div className="mb-6">
        <VolumeChart data={VOLUME_DATA} />
      </div>

      <input
        type="text"
        placeholder="Search coin..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 outline-none"
      />

      <Card>
        <div className="space-y-4">
          {filtered.map((coin) => (
            <div
              key={coin.sym}
              className="flex items-center justify-between border-b border-slate-800 pb-3"
            >
              <div className="flex items-center gap-3">
                <CoinIcon sym={coin.sym} color={coin.color} />
                <div>
                  <h3 className="font-medium">{coin.sym}</h3>
                  <p className="text-sm text-slate-400">{coin.name}</p>
                </div>
              </div>

              <div className="text-right">
                <p>{coin.price.toFixed(8)}</p>
                <p className={coin.change >= 0 ? "text-green-400 text-sm" : "text-red-400 text-sm"}>
                  {coin.change >= 0 ? "+" : ""}
                  {coin.change.toFixed(2)}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Markets;