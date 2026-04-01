import PageHeader from "../Components/common/PageHeader";
import Button from "../Components/common/Button";
import StatCard from "../Components/common/StatCard";
import Card from "../Components/common/Card";
import CoinIcon from "../Components/common/CoinIcon";
import PortfolioChart from "../Components/charts/PortfolioChart";
import PriceChart from "../Components/charts/PriceChart";
import VolumeChart from "../Components/charts/VolumeChart";
import { HOLDINGS, PRICE_HISTORY, VOLUME_DATA } from "../data/mockData";

const Dashboard = ({ coins, setRoute }) => {
  return (
    <div className="p-6">
      <PageHeader
        title="Crypto Dashboard"
        subtitle="Welcome back, Charles. Here's your portfolio overview."
      >
        <Button>Invite a Friend</Button>
        <Button className="bg-blue-600 border-blue-600 hover:bg-blue-500" onClick={() => setRoute("trade")}>
          + New Trade
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard label="Total Balance" value="$53,252" sub="2.30 BTC" change="+6.15%" />
        <StatCard label="USD / BTC" value="$23,077" sub="Vol: 132,691 BTC" change="+1.91%" />
        <StatCard label="LTC / BTC" value="0.00256" sub="Vol: 31,268 BTC" change="-6.71%" />
        <StatCard label="ETH / BTC" value="0.07334" sub="Vol: 32,982 BTC" change="+2.25%" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <PriceChart data={PRICE_HISTORY} />
        <PortfolioChart data={HOLDINGS} />
      </div>

      <div className="mb-6">
        <VolumeChart data={VOLUME_DATA} />
      </div>

      <Card className="mb-6">
        <h3 className="text-lg font-semibold mb-4">Markets</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-slate-400">
              <tr className="border-b border-slate-700">
                <th className="text-left py-3">Coin</th>
                <th className="text-left py-3">Price</th>
                <th className="text-left py-3">Volume</th>
                <th className="text-left py-3">Change</th>
              </tr>
            </thead>
            <tbody>
              {coins.map((coin) => (
                <tr key={coin.sym} className="border-b border-slate-800 hover:bg-slate-800/40">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <CoinIcon sym={coin.sym} color={coin.color} />
                      <div>
                        <p className="font-medium">{coin.sym}</p>
                        <p className="text-slate-400 text-xs">{coin.name}</p>
                      </div>
                    </div>
                  </td>
                  <td>{coin.price.toFixed(8)}</td>
                  <td>{coin.vol.toLocaleString()}</td>
                  <td className={coin.change >= 0 ? "text-green-400" : "text-red-400"}>
                    {coin.change >= 0 ? "+" : ""}
                    {coin.change.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;