import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Lightbulb, TrendingDown, Leaf, DollarSign } from "lucide-react";

interface Recommendation {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  savings: string;
  impact: "high" | "medium" | "low";
}

export const EnergyRecommendations = () => {
  const recommendations: Recommendation[] = [
    {
      id: "1",
      icon: <Lightbulb className="h-5 w-5" />,
      title: "Shift Heavy Loads to Off-Peak",
      description: "Run dishwasher and laundry between 10 PM - 6 AM",
      savings: "$23/month",
      impact: "high",
    },
    {
      id: "2",
      icon: <TrendingDown className="h-5 w-5" />,
      title: "Reduce HVAC Temperature by 2°F",
      description: "Small adjustment can lead to significant savings",
      savings: "$15/month",
      impact: "medium",
    },
    {
      id: "3",
      icon: <Leaf className="h-5 w-5" />,
      title: "Consider Solar Panel Installation",
      description: "Based on your usage, ROI estimated at 6.5 years",
      savings: "$890/year",
      impact: "high",
    },
  ];

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "high":
        return "success";
      case "medium":
        return "warning";
      case "low":
        return "secondary";
      default:
        return "secondary";
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Energy Insights</h3>
            <p className="text-sm text-muted-foreground">
              Personalized recommendations to reduce consumption
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-success" />
            <span className="font-medium">Save up to $128/mo</span>
          </div>
        </div>

        <div className="space-y-3">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className="border border-border rounded-lg p-4 hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg bg-${getImpactColor(rec.impact)}/10`}>
                  <div className={`text-${getImpactColor(rec.impact)}`}>{rec.icon}</div>
                </div>
                <div className="flex-1 space-y-2">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-sm">{rec.title}</p>
                      <span className="text-success text-sm font-semibold whitespace-nowrap">
                        {rec.savings}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">{rec.description}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-8 text-xs w-full sm:w-auto"
                  >
                    Learn More
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
