import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";

const Orders = () => {
  return (
    <div className="p-6">
      <PageHeader title="Order Book" subtitle="Real-time buy & sell orders" />

      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-red-400 font-semibold mb-4">Sell Orders</h3>
          <div className="space-y-2 text-sm text-slate-300">
            <div className="flex justify-between"><span>0.03892501</span><span>1.24864875</span></div>
            <div className="flex justify-between"><span>0.03893754</span><span>0.19373225</span></div>
          </div>
        </Card>

        <Card>
          <h3 className="text-green-400 font-semibold mb-4">Buy Orders</h3>
          <div className="space-y-2 text-sm text-slate-300">
            <div className="flex justify-between"><span>0.03892000</span><span>0.00873616</span></div>
            <div className="flex justify-between"><span>0.03890500</span><span>2.58305468</span></div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Orders;