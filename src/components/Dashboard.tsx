import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Zap, TrendingDown, TrendingUp, AlertTriangle, Battery } from "lucide-react";

interface EnergyMetric {
  label: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  status: "success" | "warning" | "destructive";
}

export const Dashboard = () => {
  const metrics: EnergyMetric[] = [
    {
      label: "Current Usage",
      value: "2.4 kW",
      change: -12,
      icon: <Zap className="h-5 w-5" />,
      status: "success",
    },
    {
      label: "Today's Total",
      value: "18.7 kWh",
      change: 5,
      icon: <Battery className="h-5 w-5" />,
      status: "warning",
    },
    {
      label: "Monthly Average",
      value: "542 kWh",
      change: -8,
      icon: <TrendingDown className="h-5 w-5" />,
      status: "success",
    },
    {
      label: "Cost Projection",
      value: "$127.80",
      change: 3,
      icon: <TrendingUp className="h-5 w-5" />,
      status: "warning",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {metrics.map((metric, index) => (
        <Card
          key={index}
          className="p-6 hover:shadow-lg transition-all duration-300 border-border/50"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`p-2 rounded-lg bg-${metric.status}/10`}>
              <div className={`text-${metric.status}`}>{metric.icon}</div>
            </div>
            <Badge
              variant={metric.change < 0 ? "secondary" : "destructive"}
              className="text-xs"
            >
              {metric.change > 0 ? "+" : ""}
              {metric.change}%
            </Badge>
          </div>
          <div className="space-y-1">
            <p className="text-sm text-muted-foreground">{metric.label}</p>
            <p className="text-2xl font-bold">{metric.value}</p>
          </div>
        </Card>
      ))}
    </div>
  );
};
