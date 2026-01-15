import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Leaf, Trees, Car, Home } from 'lucide-react';

interface EnvironmentalImpactWidgetProps {
  totalEnergyKwh: number;
}

export function EnvironmentalImpactWidget({ totalEnergyKwh }: EnvironmentalImpactWidgetProps) {
  // Environmental impact calculations
  // Average CO2 emissions per kWh from grid: ~0.5 kg (varies by country)
  const co2SavedKg = totalEnergyKwh * 0.5;
  // Average tree absorbs ~21 kg CO2 per year
  const treesEquivalent = (co2SavedKg / 21) * 12; // Monthly equivalent
  // Average car emits ~0.21 kg CO2 per km
  const carKmEquivalent = co2SavedKg / 0.21;
  // Average home uses ~30 kWh per day
  const homeDaysEquivalent = totalEnergyKwh / 30;

  const impacts = [
    {
      label: 'CO₂ Saved',
      value: co2SavedKg >= 1000 ? (co2SavedKg / 1000).toFixed(1) : co2SavedKg.toFixed(1),
      unit: co2SavedKg >= 1000 ? 'tonnes' : 'kg',
      icon: Leaf,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950/30',
      borderColor: 'border-green-200 dark:border-green-800',
    },
    {
      label: 'Trees Equivalent',
      value: treesEquivalent.toFixed(1),
      unit: 'trees/month',
      icon: Trees,
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
      borderColor: 'border-emerald-200 dark:border-emerald-800',
    },
    {
      label: 'Driving Saved',
      value: carKmEquivalent >= 1000 ? (carKmEquivalent / 1000).toFixed(1) : carKmEquivalent.toFixed(0),
      unit: carKmEquivalent >= 1000 ? 'k km' : 'km',
      icon: Car,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30',
      borderColor: 'border-blue-200 dark:border-blue-800',
    },
    {
      label: 'Home Power',
      value: homeDaysEquivalent.toFixed(1),
      unit: 'days',
      icon: Home,
      color: 'text-orange-500',
      bgColor: 'bg-orange-50 dark:bg-orange-950/30',
      borderColor: 'border-orange-200 dark:border-orange-800',
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-2xl">Environmental Impact</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Your solar contribution</CardDescription>
          </div>
          <Badge variant="secondary" className="bg-green-500 text-white text-[10px] sm:text-xs">
            Eco-friendly
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 sm:space-y-6">
          {/* Impact Grid */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            {impacts.map((impact) => (
              <div
                key={impact.label}
                className={`p-2 sm:p-3 ${impact.bgColor} rounded-lg border ${impact.borderColor}`}
              >
                <div className="flex items-start gap-2">
                  <impact.icon className={`h-4 w-4 sm:h-5 sm:w-5 ${impact.color} shrink-0 mt-0.5`} />
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground truncate">{impact.label}</p>
                    <div className="flex items-baseline gap-1">
                      <span className={`text-lg sm:text-xl font-bold ${impact.color}`}>{impact.value}</span>
                      <span className="text-[10px] sm:text-xs text-muted-foreground">{impact.unit}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Total Energy Generated */}
          <div className="p-3 sm:p-4 bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30 rounded-lg border border-green-200 dark:border-green-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs sm:text-sm font-medium text-green-900 dark:text-green-100">Total Clean Energy</span>
              <Leaf className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-green-600 dark:text-green-400">
              {totalEnergyKwh >= 1000 ? (totalEnergyKwh / 1000).toFixed(2) : totalEnergyKwh.toFixed(1)}
              <span className="text-sm sm:text-base font-normal ml-1">
                {totalEnergyKwh >= 1000 ? 'MWh' : 'kWh'}
              </span>
            </p>
          </div>

          {/* Progress to Goal */}
          <div>
            <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground mb-1">
              <span>Monthly Goal Progress</span>
              <span>{Math.min(100, (totalEnergyKwh / 50) * 100).toFixed(0)}% of 50 kWh</span>
            </div>
            <div className="h-2 sm:h-3 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-green-500 to-emerald-500 transition-all"
                style={{ width: `${Math.min(100, (totalEnergyKwh / 50) * 100)}%` }}
              ></div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
