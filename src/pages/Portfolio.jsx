import PageHeader from "../Components/common/PageHeader";
import Card from "../Components/common/Card";
import PortfolioChart from "../Components/charts/PortfolioChart";
import PriceChart from "../Components/charts/PriceChart";
import { HOLDINGS, PRICE_HISTORY } from "../data/mockData";

const Portfolio = () => {
  return (
    <div className="p-6">
      <PageHeader title="Portfolio" subtitle="Asset allocation overview" />

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <PortfolioChart data={HOLDINGS} />
        <PriceChart data={PRICE_HISTORY} />
      </div>
    </div>
  );
};

export default Portfolio;