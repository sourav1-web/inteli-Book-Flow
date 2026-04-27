import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  AmpersandIcon,
  ArrowRightLeft,
  ArrowUp,
  BadgeDollarSign,
  EllipsisVertical,
} from "lucide-react";
import React from "react";

const TotalBalance = () => {
  return (
    <Card className="h-full border-0 shadow-none p-3 gap-5">
      <div className="space-y-1">
        <div className="flex justify-between font-medium items-center text-sm text-muted-foreground">
          Total Balance
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-xl font-semibold">$789904</span>
          <div className="flex gap-2 items-center">
            <div className="bg-green-500/10 text-green-600 px-2 py-0.5 text-xs flex gap-1 items-center rounded-full">
              <ArrowUp className="size-3" />
              5%
            </div>
            <span className="text-xs text-muted-foreground">
              than last month
            </span>
          </div>
        </div>

        <div className="flex gap-3 items-center w-full mt-4">
          <Button className="rounded-full flex-1" size="lg">
            <ArrowRightLeft className="size-4" />
            Transfer
          </Button>
          <Button variant="secondary" className="rounded-full flex-1" size="lg">
            <ArrowRightLeft className="size-4" />
            Request
          </Button>
        </div>
      </div>
      <div className="bg-secondary rounded-lg p-2 flex flex-col gap-2">
        <div className="divide-x flex items-center">
          <span className="text-xs px-2">Wallet</span>
          <span className="text-xs text-muted-foreground px-2">
            Total Wallet 5
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <Card className="border-0 shadow-none p-2 gap-2">
            <div className="flex justify-between gap-2 items-center">
              <div className="flex gap-1 items-center">
                <div className="size-6 bg-secondary flex justify-center items-center rounded-full">
                  <BadgeDollarSign className="size-3.5 text-scecondary-foreground" />
                </div>
                <span className="font-medium">USD</span>
              </div>
              <EllipsisVertical className="size-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-sm">$20002</span>
              <span className="text-xs text-muted-foreground line-clamp-1">
                Limit is $10 per month
              </span>
            </div>

            <span className="text-green-600 font-medium text-sm">Active</span>
          </Card>
          <Card className="border-0 shadow-none p-2 gap-2">
            <div className="flex justify-between gap-2 items-center">
              <div className="flex gap-1 items-center">
                <div className="size-6 bg-secondary flex justify-center items-center rounded-full">
                  <BadgeDollarSign className="size-3.5 text-scecondary-foreground" />
                </div>
                <span className="font-medium">USD</span>
              </div>
              <EllipsisVertical className="size-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-sm">$20002</span>
              <span className="text-xs text-muted-foreground line-clamp-1">
                Limit is $10 per month
              </span>
            </div>

            <span className="text-green-600 font-medium text-sm">Active</span>
          </Card>
          <Card className="border-0 shadow-none p-2 gap-2">
            <div className="flex justify-between gap-2 items-center">
              <div className="flex gap-1 items-center">
                <div className="size-6 bg-secondary flex justify-center items-center rounded-full">
                  <BadgeDollarSign className="size-3.5 text-scecondary-foreground" />
                </div>
                <span className="font-medium">USD</span>
              </div>
              <EllipsisVertical className="size-3.5" />
            </div>
            <div className="flex flex-col">
              <span className="font-medium text-sm">$20002</span>
              <span className="text-xs text-muted-foreground line-clamp-1">
                Limit is $10 per month
              </span>
            </div>

            <span className="text-green-600 font-medium text-sm">Active</span>
          </Card>
        </div>
      </div>
    </Card>
  );
};

export default TotalBalance;
