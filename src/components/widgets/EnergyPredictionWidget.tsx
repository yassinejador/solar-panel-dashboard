import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { EnergyPrediction } from '@/types/solar-panel.types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, Calendar, Sparkles } from 'lucide-react';

interface EnergyPredictionWidgetProps {
  predictions: EnergyPrediction[];
  days?: number;
}

export function EnergyPredictionWidget({ predictions, days = 30 }: EnergyPredictionWidgetProps) {
  if (!predictions || predictions.length === 0) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-2 sm:pb-6">
          <CardTitle className="text-base sm:text-2xl">Energy Forecast</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Predicted energy production for next {days} days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-48 sm:h-64 text-muted-foreground text-sm">
            Loading prediction data...
          </div>
        </CardContent>
      </Card>
    );
  }

  const chartData = predictions.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    }),
    energy: Number((item.predictedEnergy / 1000).toFixed(2)),
    confidence: Number((item.confidence * 100).toFixed(0)),
  }));

  const totalPredicted = predictions.reduce((sum, p) => sum + p.predictedEnergy, 0);
  const avgDaily = totalPredicted / predictions.length;
  const avgConfidence = predictions.reduce((sum, p) => sum + p.confidence, 0) / predictions.length;

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-2xl">Energy Forecast</CardTitle>
            <CardDescription className="text-xs sm:text-sm">AI-powered predictions for next {days} days</CardDescription>
          </div>
          <Badge variant="secondary" className="flex items-center gap-1 w-fit text-[10px] sm:text-xs">
            <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
            {(avgConfidence * 100).toFixed(0)}% Confidence
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:px-6">
        <div className="space-y-4 sm:space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4">
            <div className="p-2 sm:p-4 bg-linear-to-br from-purple-50 to-purple-100 dark:from-purple-950/30 dark:to-purple-900/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600 dark:text-purple-400" />
                <span className="text-[10px] sm:text-xs font-medium text-purple-900 dark:text-purple-100">Period</span>
              </div>
              <p className="text-lg sm:text-2xl font-bold text-purple-600 dark:text-purple-400">
                {days}
              </p>
              <p className="text-[10px] sm:text-xs text-purple-600/70 dark:text-purple-400/70">Days</p>
            </div>
            <div className="p-2 sm:p-4 bg-linear-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 dark:text-blue-400" />
                <span className="text-[10px] sm:text-xs font-medium text-blue-900 dark:text-blue-100 truncate">Total</span>
              </div>
              <p className="text-lg sm:text-2xl font-bold text-blue-600 dark:text-blue-400">
                {(totalPredicted / 1000).toFixed(1)}
              </p>
              <p className="text-[10px] sm:text-xs text-blue-600/70 dark:text-blue-400/70">kWh</p>
            </div>
            <div className="p-2 sm:p-4 bg-linear-to-br from-green-50 to-green-100 dark:from-green-950/30 dark:to-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-1 sm:gap-2 mb-0.5 sm:mb-1">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 dark:text-green-400" />
                <span className="text-[10px] sm:text-xs font-medium text-green-900 dark:text-green-100 truncate">Daily Avg</span>
              </div>
              <p className="text-lg sm:text-2xl font-bold text-green-600 dark:text-green-400">
                {(avgDaily / 1000).toFixed(2)}
              </p>
              <p className="text-[10px] sm:text-xs text-green-600/70 dark:text-green-400/70">kWh/day</p>
            </div>
          </div>

          {/* Bar Chart */}
          <div className="h-48 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 5, left: -20, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                <XAxis
                  dataKey="date"
                  tick={{ fill: 'currentColor', fontSize: 9 }}
                  tickMargin={5}
                  angle={-45}
                  textAnchor="end"
                  interval={2}
                />
                <YAxis
                  tick={{ fill: 'currentColor', fontSize: 10 }}
                  width={35}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  labelStyle={{ color: 'hsl(var(--foreground))' }}
                  formatter={(value: any, name?: string) => {
                    if (name === 'energy') return [`${value} kWh`, 'Predicted Energy'];
                    if (name === 'confidence') return [`${value}%`, 'Confidence'];
                    return [value, name || ''];
                  }}
                />
                <ReferenceLine
                  y={Number((avgDaily / 1000).toFixed(2))}
                  stroke="hsl(var(--muted-foreground))"
                  strokeDasharray="3 3"
                />
                <Bar
                  dataKey="energy"
                  fill="#8b5cf6"
                  name="energy"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Insights */}
          <div className="p-3 sm:p-4 bg-muted/50 rounded-lg border border-border">
            <h4 className="text-xs sm:text-sm font-semibold mb-2 flex items-center gap-2">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary" />
              Forecast Insights
            </h4>
            <ul className="space-y-1 text-[10px] sm:text-sm text-muted-foreground">
              <li>Expected to generate {(totalPredicted / 1000).toFixed(1)} kWh over {days} days</li>
              <li>Average daily production: {(avgDaily / 1000).toFixed(2)} kWh</li>
              <li>Forecast confidence: {(avgConfidence * 100).toFixed(0)}%</li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
