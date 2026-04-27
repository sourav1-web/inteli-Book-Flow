import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { BanknoteArrowDown, Nfc, Plus, Wifi } from "lucide-react";
import React from "react";

const CreditCard = () => {
  const cards = [
    {
      status: "Active",
      number: "**** **** **** 6782",
      exp: "09/29",
      cvv: "611",
      bg: "from-primary via-primary/80 to-primary/60",
      logo: "bg-white/20",
    },
    {
      status: "Active",
      number: "**** **** **** 4356",
      exp: "07/28",
      cvv: "143",
      bg: "from-emerald-500 via-teal-500 to-cyan-500",
      logo: "bg-white/20",
    },
  ];

  return (
    <Card className="shadow-none border-0 gap-2 p-0">
      <div className="flex justify-between items-center p-3">
        <div className="flex gap-2 items-center">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full h-7 w-7"
          >
            {" "}
            <BanknoteArrowDown className="size-4" />
          </Button>
          <span className="font-medium">My Cards</span>
        </div>
        <Button variant="secondary" className="h-7">
          <Plus />
          New
        </Button>
      </div>

      <div className="w-full overflow-x-auto">
        <div className="flex gap-1 w-max">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className={`relative rounded-2xl p-4 shadow-lg transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:shadow-2xl bg-gradient-to-r flex flex-col justify-between ${card.bg}`}
              style={{ minHeight: 160 }}
            >

              <div className="flex justify-between items-center">
                <div className="flex gap-2 items-center">
                    <Nfc className="text-white size-5"/>
                  <Badge className="bg-white text-black">{card.status}</Badge>
                </div>
                <div
                  className="flex -space-x-2"
                >
                  <span className="h-4 w-4 rounded-full bg-orange-600/70" />
                  <span className="h-4 w-4 rounded-full bg-red-600/70" />
                </div>
              </div>

          

              <div className="grid grid-cols-4 gap-4 text-xs text-primary-foreground">
                <div className="col-span-2">
                  <div className="flex flex-col gap-1">
                    <span>Card Number</span>
                    <span className="font-medium">{card.number}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span>EXP</span>
                  <span className="font-medium">{card.exp}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span>CVV</span>
                  <span className="font-medium">{card.cvv}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default CreditCard;
