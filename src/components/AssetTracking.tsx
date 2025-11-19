import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Activity, Calendar } from "lucide-react";

interface Asset {
  id: string;
  name: string;
  location: string;
  status: "online" | "offline" | "maintenance";
  lastUpdate: string;
  nextMaintenance: string;
}

export const AssetTracking = () => {
  const assets: Asset[] = [
    {
      id: "M-4521",
      name: "Smart Meter Zone A",
      location: "Building 12, Floor 3",
      status: "online",
      lastUpdate: "2 min ago",
      nextMaintenance: "Apr 15, 2025",
    },
    {
      id: "M-4522",
      name: "Smart Meter Zone B",
      location: "Building 12, Floor 5",
      status: "online",
      lastUpdate: "5 min ago",
      nextMaintenance: "Apr 18, 2025",
    },
    {
      id: "M-4523",
      name: "Smart Meter Zone C",
      location: "Building 14, Floor 2",
      status: "maintenance",
      lastUpdate: "1 hour ago",
      nextMaintenance: "In progress",
    },
    {
      id: "M-4524",
      name: "Smart Meter Zone D",
      location: "Building 14, Floor 7",
      status: "online",
      lastUpdate: "1 min ago",
      nextMaintenance: "May 2, 2025",
    },
  ];

  const getStatusVariant = (status: string): "secondary" | "destructive" | "default" => {
    switch (status) {
      case "online":
        return "secondary";
      case "offline":
        return "destructive";
      case "maintenance":
        return "default";
      default:
        return "secondary";
    }
  };

  return (
    <Card className="p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Asset Tracking</h3>
            <p className="text-sm text-muted-foreground">
              Real-time monitoring of deployed meters
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
              <span className="text-xs text-muted-foreground">
                {assets.filter((a) => a.status === "online").length} Online
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-sm">{asset.name}</p>
                    <Badge variant={getStatusVariant(asset.status)} className="text-xs">
                      {asset.status}
                    </Badge>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2 text-xs">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{asset.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                      <Activity className="h-3.5 w-3.5" />
                      <span>Updated {asset.lastUpdate}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>Next maintenance: {asset.nextMaintenance}</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-mono text-muted-foreground">{asset.id}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};