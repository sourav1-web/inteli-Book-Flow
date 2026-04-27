import DebounceSmallSearchInput from "@/components/custom/DebounceSearch";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ListFilter } from "lucide-react";
import React from "react";

const orders = [
  {
    orderId: "ORD001",
    price: 1200,
    activityName: "Order Created",
    date: "2026-03-01T10:15:00",
  },
  {
    orderId: "ORD002",
    price: 850,
    activityName: "Payment Received",
    date: "2026-03-02T11:20:00",
  },
  {
    orderId: "ORD003",
    price: 640,
    activityName: "Order Shipped",
    date: "2026-03-03T12:30:00",
  },
  {
    orderId: "ORD004",
    price: 2200,
    activityName: "Order Delivered",
    date: "2026-03-04T13:10:00",
  },
  {
    orderId: "ORD005",
    price: 1750,
    activityName: "Order Created",
    date: "2026-03-05T09:45:00",
  },
  {
    orderId: "ORD006",
    price: 990,
    activityName: "Payment Failed",
    date: "2026-03-06T14:25:00",
  },
  {
    orderId: "ORD007",
    price: 1430,
    activityName: "Order Cancelled",
    date: "2026-03-07T15:35:00",
  },
  {
    orderId: "ORD008",
    price: 780,
    activityName: "Refund Initiated",
    date: "2026-03-08T16:05:00",
  },
  {
    orderId: "ORD009",
    price: 2600,
    activityName: "Order Created",
    date: "2026-03-09T17:15:00",
  },
  {
    orderId: "ORD010",
    price: 1340,
    activityName: "Order Shipped",
    date: "2026-03-10T18:40:00",
  },
  {
    orderId: "ORD011",
    price: 920,
    activityName: "Order Delivered",
    date: "2026-03-11T19:20:00",
  },
  {
    orderId: "ORD012",
    price: 1580,
    activityName: "Payment Received",
    date: "2026-03-12T20:10:00",
  },
  {
    orderId: "ORD013",
    price: 1120,
    activityName: "Order Created",
    date: "2026-03-13T08:50:00",
  },
  {
    orderId: "ORD014",
    price: 2050,
    activityName: "Order Shipped",
    date: "2026-03-14T09:30:00",
  },
  {
    orderId: "ORD015",
    price: 670,
    activityName: "Order Delivered",
    date: "2026-03-15T10:05:00",
  },
  {
    orderId: "ORD016",
    price: 1890,
    activityName: "Refund Completed",
    date: "2026-03-16T11:55:00",
  },
  {
    orderId: "ORD017",
    price: 740,
    activityName: "Order Created",
    date: "2026-03-17T12:45:00",
  },
  {
    orderId: "ORD018",
    price: 1320,
    activityName: "Payment Received",
    date: "2026-03-18T13:25:00",
  },
  {
    orderId: "ORD019",
    price: 980,
    activityName: "Order Cancelled",
    date: "2026-03-19T14:15:00",
  },
  {
    orderId: "ORD020",
    price: 2100,
    activityName: "Order Delivered",
    date: "2026-03-20T15:00:00",
  },
];
const RecentActivity = () => {
  return (
    <Card className="h-full max-h-[350px] shadow-none border-0 p-3 gap-3">
      <div className="flex justify-between items-center">
        <span className="font-semibold">Recent Activity</span>
        <div className="flex gap-1 items-center">
          <DebounceSmallSearchInput />
          <Button variant="outline" size="icon">
            <ListFilter />{" "}
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto border border-border/50 rounded-lg">
        <Table>
          <TableHeader className="bg-secondary">
            <TableRow className="bg-muted/50 sticky top-0 z-10 border-0!">
              <TableHead className="font-bold">File Number</TableHead>
              <TableHead className="font-bold">File Details</TableHead>
              <TableHead className="font-bold">File Status</TableHead>
              <TableHead className="font-bold">Last Update</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="border-0">
            {orders.map((item, i) => (
              <TableRow
                key={i}
                className="hover:bg-muted/30 transition-colors border-0"
              >
                <TableCell>{item?.orderId}</TableCell>

                <TableCell>{item?.price}</TableCell>

                <TableCell>{item?.activityName}</TableCell>

                <TableCell>{item?.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
};

export default RecentActivity;
