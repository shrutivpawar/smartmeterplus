import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AlertTriangle, CheckCircle, Clock, Wrench } from "lucide-react";

interface Alert {
  id: string;
  severity: "low" | "medium" | "high";
  title: string;
  description: string;
  timestamp: string;
  action?: string;
}

export const PredictiveMaintenance = () => {
  const alerts: Alert[] = [
    {
      id: "1",
      severity: "high",
      title: "Meter #M-4521 Anomaly Detected",
      description: "Unusual consumption pattern detected. Potential calibration issue.",
      timestamp: "2 hours ago",
      action: "Schedule Inspection",
    },
    {
      id: "2",
      severity: "medium",
      title: "Asset #A-8932 Maintenance Due",
      description: "Scheduled maintenance window approaching in 7 days.",
      timestamp: "1 day ago",
      action: "View Details",
    },
    {
      id: "3",
      severity: "low",
      title: "Performance Optimization Available",
      description: "3 meters showing sub-optimal communication latency.",
      timestamp: "3 days ago",
      action: "Optimize",
    },
  ];

  const getSeverityColor = (severity: string): "destructive" | "default" | "secondary" => {
    switch (severity) {
      case "high":
        return "destructive";
      case "medium":
        return "default";
      case "low":
        return "secondary";
      default:
        return "secondary";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertTriangle className="h-4 w-4" />;
      case "medium":
        return <Clock className="h-4 w-4" />;
      case "low":
        return <Wrench className="h-4 w-4" />;
      default:
        return <CheckCircle className="h-4 w-4" />;
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Predictive Maintenance</h3>
            <p className="text-sm text-muted-foreground">
              AI-powered asset monitoring and alerts
            </p>
          </div>
          <Badge variant="secondary" className="text-xs">
            {alerts.length} Active
          </Badge>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  alert.severity === 'high' ? 'bg-destructive/10' :
                  alert.severity === 'medium' ? 'bg-accent/10' :
                  'bg-secondary/10'
                } mt-0.5`}>
                  <div className={`${
                    alert.severity === 'high' ? 'text-destructive' :
                    alert.severity === 'medium' ? 'text-accent' :
                    'text-secondary'
                  }`}>
                    {getSeverityIcon(alert.severity)}
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-sm">{alert.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {alert.description}
                      </p>
                    </div>
                    <Badge variant={getSeverityColor(alert.severity)} className="text-xs">
                      {alert.severity.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{alert.timestamp}</span>
                    {alert.action && (
                      <Button variant="outline" size="sm" className="h-7 text-xs">
                        {alert.action}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};
