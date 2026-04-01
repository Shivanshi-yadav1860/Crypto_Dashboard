import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";
import Button from "../Components/common/Button";
import { HOLDINGS } from "../data/mockData";

const Wallet = () => {
  return (
    <div className="p-6">
      <PageHeader title="My Wallet" subtitle="Manage your crypto assets">
        <Button className="bg-blue-600 border-blue-600 hover:bg-blue-500">+ Deposit</Button>
      </PageHeader>

      <Card className="mb-6">
        <h2 className="text-3xl font-bold">$53,252.84</h2>
        <p className="text-slate-400 mt-2">≈ 2.30841 BTC</p>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {HOLDINGS.map((item) => (
          <Card key={item.sym}>
            <div className="flex justify-between items-center mb-3">
              <div>
                <h3 className="font-semibold">{item.sym}</h3>
                <p className="text-sm text-slate-400">{item.name}</p>
              </div>
              <p className="font-semibold">${item.val.toLocaleString()}</p>
            </div>

            <div className="w-full h-2 bg-slate-800 rounded-full">
              <div
                className="h-2 bg-blue-500 rounded-full"
                style={{ width: `${item.pct}%` }}
              ></div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Wallet;