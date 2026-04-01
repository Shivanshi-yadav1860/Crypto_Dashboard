import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";
import { ALERTS_DATA } from "../data/mockData";

const AlertsPage = () => {
  return (
    <div className="p-6">
      <PageHeader title="Alerts" subtitle="Price alerts & notifications" />

      <div className="space-y-4">
        {ALERTS_DATA.map((alert, index) => (
          <Card key={index}>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{alert.title}</h3>
                <p className="text-sm text-slate-400 mt-1">{alert.desc}</p>
              </div>
              <span className="text-xs text-slate-500">{alert.time}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AlertsPage;