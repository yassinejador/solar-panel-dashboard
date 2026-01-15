import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { HistoricalEnergyData, EnergyStatistics } from '@/types/solar-panel.types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Calendar, TrendingUp, Zap } from 'lucide-react';

interface EnergyHistoryChartProps {
  data: HistoricalEnergyData[];
  statistics?: EnergyStatistics | null;
  timeRange?: string;
}

export function EnergyHistoryChart({ data, statistics, timeRange = '24 Hours' }: EnergyHistoryChartProps) {
  const chartData = data.map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    }),
    power: item.power,
    energy: item.energy,
  }));

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-2xl">Energy Production History</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Power generation over time</CardDescription>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1 w-fit text-[10px] sm:text-xs">
            <Calendar className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            {timeRange}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:px-6">
        <div className="space-y-4 sm:space-y-6">
          {/* Statistics Summary */}
          {statistics && (
            <div className="grid grid-cols-3 gap-2 sm:gap-4">
              <div className="p-2 sm:p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                  <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-[10px] sm:text-xs font-medium text-blue-900 dark:text-blue-100 truncate">Total Energy</span>
                </div>
                <p className="text-lg sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {(statistics.total / 1000).toFixed(2)}
                </p>
                <p className="text-[10px] sm:text-xs text-blue-600/70 dark:text-blue-400/70">kWh</p>
              </div>
              <div className="p-2 sm:p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
                <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 dark:text-green-400" />
                  <span className="text-[10px] sm:text-xs font-medium text-green-900 dark:text-green-100 truncate">Avg Power</span>
                </div>
                <p className="text-lg sm:text-2xl font-bold text-green-600 dark:text-green-400">
                  {statistics.average.toFixed(1)}
                </p>
                <p className="text-[10px] sm:text-xs text-green-600/70 dark:text-green-400/70">Watts</p>
              </div>
              <div className="p-2 sm:p-4 bg-orange-50 dark:bg-orange-950/30 rounded-lg border border-orange-200 dark:border-orange-800">
                <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                  <Zap className="h-3 w-3 sm:h-4 sm:w-4 text-orange-600 dark:text-orange-400" />
                  <span className="text-[10px] sm:text-xs font-medium text-orange-900 dark:text-orange-100 truncate">Peak Power</span>
                </div>
                <p className="text-lg sm:text-2xl font-bold text-orange-600 dark:text-orange-400">
                  {statistics.peak.toFixed(1)}
                </p>
                <p className="text-[10px] sm:text-xs text-orange-600/70 dark:text-orange-400/70">Watts</p>
              </div>
            </div>
          )}

          {/* Area Chart */}
          <div className="h-48 sm:h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="time"
                  tick={{ fill: 'currentColor', fontSize: 10 }}
                  tickMargin={8}
                  interval="preserveStartEnd"
                />
                <YAxis
                  tick={{ fill: 'currentColor', fontSize: 10 }}
                  width={40}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                />
                <Area
                  type="monotone"
                  dataKey="power"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorPower)"
                  name="Power (W)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
