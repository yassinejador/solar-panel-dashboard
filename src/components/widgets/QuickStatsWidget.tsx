import { Card, CardContent } from '@/components/ui/card';
import { Zap, TrendingUp, Clock, Target } from 'lucide-react';

interface QuickStatsProps {
  currentPower: number;
  todayEnergy: number;
  efficiency: number;
  uptime: number;
}

export function QuickStatsWidget({ currentPower, todayEnergy, efficiency, uptime }: QuickStatsProps) {
  const stats = [
    {
      label: 'Current Power',
      value: `${currentPower.toFixed(1)}`,
      unit: 'W',
      icon: Zap,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-50 dark:bg-yellow-950/30',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
    },
    {
      label: "Today's Energy",
      value: `${(todayEnergy / 1000).toFixed(2)}`,
      unit: 'kWh',
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-50 dark:bg-green-950/30',
      borderColor: 'border-green-200 dark:border-green-800',
    },
    {
      label: 'Efficiency',
      value: `${efficiency.toFixed(1)}`,
      unit: '%',
      icon: Target,
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/30',
      borderColor: 'border-blue-200 dark:border-blue-800',
    },
    {
      label: 'Uptime Today',
      value: `${uptime.toFixed(1)}`,
      unit: 'hrs',
      icon: Clock,
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/30',
      borderColor: 'border-purple-200 dark:border-purple-800',
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className={`${stat.bgColor} border ${stat.borderColor}`}>
          <CardContent className="p-3 sm:p-4">
            <div className="flex items-start justify-between">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground mb-1">{stat.label}</p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-xl sm:text-3xl font-bold ${stat.color}`}>{stat.value}</span>
                  <span className="text-xs sm:text-sm text-muted-foreground">{stat.unit}</span>
                </div>
              </div>
              <stat.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${stat.color} shrink-0`} />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
