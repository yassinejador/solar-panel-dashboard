import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { EnergyData } from '@/types/solar-panel.types';
import { Zap, Battery, Activity } from 'lucide-react';

interface CurrentEnergyWidgetProps {
  energy: EnergyData | null;
}

export function CurrentEnergyWidget({ energy }: CurrentEnergyWidgetProps) {
  if (!energy) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-2 sm:pb-6">
          <CardTitle className="text-base sm:text-2xl">Current Energy</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Real-time power generation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
            Loading energy data...
          </div>
        </CardContent>
      </Card>
    );
  }

  const { current, voltage, current_amperage } = energy;

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <CardTitle className="text-base sm:text-2xl">Current Energy</CardTitle>
        <CardDescription className="text-xs sm:text-sm">Real-time power generation</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 sm:space-y-6">
          {/* Main power display */}
          <div className="text-center p-4 sm:p-6 bg-linear-to-br from-primary/10 to-primary/5 rounded-lg border border-primary/20">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              <span className="text-xs sm:text-sm font-medium text-muted-foreground">Current Power</span>
            </div>
            <p className="text-3xl sm:text-5xl font-bold text-primary mb-1">
              {current.toFixed(1)}
            </p>
            <p className="text-xs sm:text-sm text-muted-foreground">Watts (W)</p>
          </div>

          {/* Voltage and Current grid */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-4 bg-secondary rounded-lg">
              <Battery className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 mt-0.5 sm:mt-1 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">Voltage</p>
                <p className="text-lg sm:text-2xl font-bold truncate">{voltage.toFixed(2)}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Volts (V)</p>
              </div>
            </div>
            <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-4 bg-secondary rounded-lg">
              <Activity className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 mt-0.5 sm:mt-1 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">Current</p>
                <p className="text-lg sm:text-2xl font-bold truncate">{current_amperage.toFixed(2)}</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">Amperes (A)</p>
              </div>
            </div>
          </div>

          {/* Power level indicator */}
          <div>
            <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground mb-1 sm:mb-2">
              <span>Power Level</span>
              <span>{((current / 200) * 100).toFixed(0)}%</span>
            </div>
            <div className="h-2 sm:h-3 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-500 ${
                  current > 150
                    ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                    : current > 75
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500'
                    : 'bg-gradient-to-r from-red-500 to-orange-500'
                }`}
                style={{ width: `${Math.min((current / 200) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground mt-1">
              <span>0W</span>
              <span>100W</span>
              <span>200W</span>
            </div>
          </div>

          {/* Efficiency calculation */}
          <div className="p-2 sm:p-3 bg-muted/50 rounded-lg border border-border">
            <div className="flex justify-between items-center">
              <span className="text-xs sm:text-sm text-muted-foreground">Efficiency</span>
              <span className="text-base sm:text-lg font-semibold">
                {((current / 200) * 100).toFixed(1)}%
              </span>
            </div>
            <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
              Based on 200W maximum capacity
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
