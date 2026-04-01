import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";

const Settings = () => {
  return (
    <div className="p-6">
      <PageHeader title="Settings" />

      <Card>
        <div className="space-y-4">
          <div className="flex justify-between">
            <span>Price Alerts</span>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="flex justify-between">
            <span>Email Notifications</span>
            <input type="checkbox" defaultChecked />
          </div>
          <div className="flex justify-between">
            <span>Dark Mode</span>
            <input type="checkbox" defaultChecked />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Settings;