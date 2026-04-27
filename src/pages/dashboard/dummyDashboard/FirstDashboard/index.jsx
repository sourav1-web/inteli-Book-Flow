import React from "react";
import IncomeChart from "./IncomeChart";
import MoneyStats from "./MoneyStats";
import TotalBalance from "./TotalBalance";
import RecentActivity from "./RecentActivity";
import CreditCard from "./CreditCard";
import SpendingLimit from "./SpendingLimit";

const FirstDashboard = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <TotalBalance />
      <MoneyStats />
      <IncomeChart />
      <SpendingLimit />
      <div className="md:row-span-2 md:col-span-2">
        <RecentActivity />
      </div>
      <CreditCard />
    </div>
  );
};

export default FirstDashboard;
