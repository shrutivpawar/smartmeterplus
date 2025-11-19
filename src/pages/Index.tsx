import { Dashboard } from "@/components/Dashboard";
import { EnergyChart } from "@/components/EnergyChart";
import { MeterReader } from "@/components/MeterReader";
import { PredictiveMaintenance } from "@/components/PredictiveMaintenance";
import { EnergyRecommendations } from "@/components/EnergyRecommendations";
import { AssetTracking } from "@/components/AssetTracking";
import { Button } from "@/components/ui/button";
import { Menu, Bell, Settings, User } from "lucide-react";
import heroMeter from "@/assets/hero-meter.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  SmartMeter Pro
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">
                  Intelligent Energy Management
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Bell className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  AI-Powered Utility Management
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Smart Metering
                <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Redefined
                </span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl">
                Harness the power of OCR, AI, and IoT to transform your energy monitoring.
                Predict maintenance needs, optimize consumption, and track assets in real-time.
              </p>
              <div className="flex gap-3">
                <Button size="lg" className="shadow-lg hover:shadow-xl transition-shadow">
                  Get Started
                </Button>
                <Button size="lg" variant="outline">
                  View Demo
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 rounded-2xl blur-3xl" />
              <img
                src={heroMeter}
                alt="Smart meter technology"
                className="relative rounded-2xl shadow-2xl border border-border"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Energy Metrics */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <Dashboard />
          </section>

          {/* Chart and Meter Reader */}
          <section className="grid lg:grid-cols-2 gap-6">
            <EnergyChart />
            <MeterReader />
          </section>

          {/* Maintenance and Recommendations */}
          <section className="grid lg:grid-cols-2 gap-6">
            <PredictiveMaintenance />
            <EnergyRecommendations />
          </section>

          {/* Asset Tracking */}
          <section>
            <AssetTracking />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="font-semibold">SmartMeter Pro</p>
              <p className="text-sm text-muted-foreground">
                Next-generation energy management platform
              </p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                API
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Support
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
