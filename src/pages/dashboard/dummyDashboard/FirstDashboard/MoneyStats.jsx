import { Card } from "@/components/ui/card";
import { ArrowDown, ArrowUp, Wallet } from "lucide-react";
import React from "react";

const MoneyStats = () => {
  return (
    <Card className="border-0 shadow-none p-3 grid grid-cols-2 gap-4 h-full">
      <div className="rounded-lg bg-linear-to-b from-primary to-primary/80 p-3 h-full flex flex-col justify-between">
        <div className="flex justify-between gap-2 items-center">
          <span className="text-primary-foreground">Total Earnings</span>
          <div className="flex justify-center items-center bg-white/20 rounded-full size-6">
            <Wallet className="size-3.5 text-white" />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-medium text-primary-foreground">
            $500
          </span>
          <div className="flex gap-1 items-center">
            <span className="rounded-full bg-white/20 px-2 py-1 text-xs text-white flex gap-1 items-center">
              <ArrowUp className="size-3.5" />
              11%
            </span>
            <span className="text-white/80 text-xs">This month</span>
          </div>
        </div>
      </div>
      <div className="rounded-lg bg-secondary p-3 h-full flex flex-col justify-between">
        <div className="flex justify-between gap-2 items-center">
          <span>Total Spending</span>
          <div className="flex justify-center items-center bg-secondary rounded-full size-6">
            <Wallet className="size-3.5 text-secondary-foreground" />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-medium">$900</span>
          <div className="flex gap-1 items-center">
            <span className="rounded-full bg-destructive/10 px-2 py-1 text-xs text-destructive flex gap-1 items-center">
              <ArrowDown className="size-3.5" />
              4%
            </span>
            <span className="text-muted-foreground text-xs">This month</span>
          </div>
        </div>
      </div>
      <div className="rounded-lg bg-secondary p-3 h-full flex flex-col justify-between">
        <div className="flex justify-between gap-2 items-center">
          <span>Total Spending</span>
          <div className="flex justify-center items-center bg-secondary rounded-full size-6">
            <Wallet className="size-3.5 text-secondary-foreground" />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-medium">$900</span>
          <div className="flex gap-1 items-center">
            <span className="rounded-full bg-destructive/10 px-2 py-1 text-xs text-destructive flex gap-1 items-center">
              <ArrowDown className="size-3.5" />
              4%
            </span>
            <span className="text-muted-foreground text-xs">This month</span>
          </div>
        </div>
      </div>
      <div className="rounded-lg bg-secondary p-3 h-full flex flex-col justify-between">
        <div className="flex justify-between gap-2 items-center">
          <span>Total Spending</span>
          <div className="flex justify-center items-center bg-secondary rounded-full size-6">
            <Wallet className="size-3.5 text-secondary-foreground" />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-2xl font-medium">$900</span>
          <div className="flex gap-1 items-center">
            <span className="rounded-full bg-destructive/10 px-2 py-1 text-xs text-destructive flex gap-1 items-center">
              <ArrowDown className="size-3.5" />
              4%
            </span>
            <span className="text-muted-foreground text-xs">This month</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default MoneyStats;
