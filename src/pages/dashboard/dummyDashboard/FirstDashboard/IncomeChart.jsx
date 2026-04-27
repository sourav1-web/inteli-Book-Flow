import React from "react";
import { TrendingUp } from "lucide-react";
import { Bar, BarChart, XAxis } from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Badge } from "@/components/ui/badge";
const chartData = [
  { month: "January", desktop: 342, mobile: 245, tablet: 123 },
  { month: "February", desktop: 876, mobile: 654, tablet: 234 },
  { month: "March", desktop: 512, mobile: 387, tablet: 156 },
  { month: "April", desktop: 629, mobile: 521, tablet: 267 },
  { month: "May", desktop: 458, mobile: 412, tablet: 213 },
  { month: "June", desktop: 781, mobile: 598, tablet: 321 },
  { month: "July", desktop: 394, mobile: 312, tablet: 145 },
  { month: "August", desktop: 925, mobile: 743, tablet: 150 },
  { month: "September", desktop: 647, mobile: 489, tablet: 212 },
  { month: "October", desktop: 532, mobile: 476, tablet: 187 },
  { month: "November", desktop: 803, mobile: 687, tablet: 298 },
  { month: "December", desktop: 271, mobile: 198, tablet: 123 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "var(--chart-1)",
  },
  mobile: {
    label: "Mobile",
    color: "var(--chart-2)",
  },
  tablet: {
    label: "Tablet",
    color: "var(--chart-3)",
  },
};

const IncomeChart = () => {
  return (
    <Card className="h-full p-3 flex flex-col gap-4 border-0 shadow-none">
      <div className="flex flex-col">
        <span className="font-semibold">Total Income</span>
        <span className="text-sm font-muted-foreground">
          View your income in a certain period of time
        </span>
      </div>
      <div className="bg-secondary p-2 flex flex-col gap-2 rounded-lg">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">Profit and Loss</span>
          <div className="flex gap-2 items-center">
            <div className="flex gap-1 items-center">
              <span className="size-2.5 bg-chart-1 rounded-xs" />
              <span className="text-xs">Profit</span>
            </div>
            <div className="flex gap-1 items-center">
              <span className="size-2.5 bg-chart-2 rounded-xs" />
              <span className="text-xs">Loss</span>
            </div>
          </div>
        </div>

        <ChartContainer config={chartConfig} className="h-[190px]">
          <BarChart accessibilityLayer data={chartData}>
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) => value.slice(0, 3)}
            />

            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar
              stackId="a"
              barSize={20}
              className="dark:text-[#1A1A1C] text-[#E4E4E7]"
              dataKey="mobile"
              fill="var(--chart-1)"
              radius={4}
              background={{ fill: "transparent", radius: 4 }} // Only Top Bar will have background else it will give render errors
              overflow="visible"
            />
            <Bar
              stackId="a"
              barSize={20}
              dataKey="tablet"
              fill="var(--chart-2)"
              radius={4}
              overflow="visible"
            />
            <Bar
              stackId="a"
              barSize={20}
              dataKey="desktop"
              fill="var(--chart-3)"
              radius={4}
              overflow="visible"
            />
          </BarChart>
        </ChartContainer>
      </div>
    </Card>
  );
};

export default IncomeChart;

const CustomGradientBar = (props) => {
  const { fill, x, y, width, height, dataKey, activeProperty, radius } = props;

  const isActive = activeProperty === "all" ? true : activeProperty === dataKey;

  return (
    <>
      <rect
        x={x}
        y={y}
        rx={radius}
        width={width}
        height={height}
        stroke="none"
        fill={fill}
        opacity={isActive ? 1 : 0.1}
        filter={
          isActive && activeProperty !== "all"
            ? `url(#glow-chart-${dataKey})`
            : undefined
        }
      />
      <defs>
        <filter
          id={`glow-chart-${dataKey}`}
          x="-200%"
          y="-200%"
          width="600%"
          height="600%"
        >
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
    </>
  );
};
