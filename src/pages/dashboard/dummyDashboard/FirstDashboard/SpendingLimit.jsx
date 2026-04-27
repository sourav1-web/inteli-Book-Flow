import { Card } from "@/components/ui/card";
import React from "react";

const SpendingLimit = () => {
  return (
    <Card className="shadow-none border-0 p-3 gap-2">
      <span className="font-semibold mb-2">Monthly spending limit</span>
      <div className="relative w-full bg-muted rounded-full h-3 overflow-hidden">
        <div className="w-2/3 h-full rounded-full bg-linear-to-br from-primary/70 to-primary" />
      </div>
      <div className="flex justify-between items-center">
        <div className="flex gap-1 items-center text-xs">
          <span className="font-medium">$14000</span>
          <span className="text-muted-foreground">Spent out of</span>
        </div>

        <span className="text-xs font-medium text-muted-foreground">$6000</span>
      </div>
    </Card>
  );
};

export default SpendingLimit;
