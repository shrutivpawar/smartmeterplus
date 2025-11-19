import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Upload, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const MeterReader = () => {
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const handleCapture = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      toast({
        title: "Reading Captured",
        description: "Meter reading processed successfully: 45,678 kWh",
      });
    }, 2000);
  };

  return (
    <Card className="p-6">
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Capture Meter Reading</h3>
          <p className="text-sm text-muted-foreground">
            Use OCR-powered AI to automatically read your meter
          </p>
        </div>

        <div className="border-2 border-dashed border-border rounded-lg p-12 text-center bg-muted/20">
          <div className="flex flex-col items-center gap-4">
            <div className="p-4 rounded-full bg-primary/10">
              <Camera className="h-8 w-8 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium mb-1">Take a photo or upload image</p>
              <p className="text-xs text-muted-foreground">
                AI will automatically detect and read the meter values
              </p>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Button
            variant="outline"
            className="w-full"
            onClick={handleCapture}
            disabled={isUploading}
          >
            <Upload className="mr-2 h-4 w-4" />
            Upload Image
          </Button>
          <Button
            className="w-full"
            onClick={handleCapture}
            disabled={isUploading}
          >
            <Camera className="mr-2 h-4 w-4" />
            {isUploading ? "Processing..." : "Capture Photo"}
          </Button>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-2 text-sm">
            <CheckCircle2 className="h-4 w-4 text-success" />
            <span className="text-muted-foreground">
              Last reading: <span className="font-medium text-foreground">45,123 kWh</span> • 2 days ago
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
