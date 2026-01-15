import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { SystemStatus } from '@/types/solar-panel.types';
import { Wifi, WifiOff, Radio, Thermometer, Battery, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react';

interface SystemStatusWidgetProps {
  status: SystemStatus | null;
}

export function SystemStatusWidget({ status }: SystemStatusWidgetProps) {
  if (!status) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-2 sm:pb-6">
          <CardTitle className="text-base sm:text-2xl">System Status</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Device health and diagnostics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
            Loading status...
          </div>
        </CardContent>
      </Card>
    );
  }

  const { isOnline, isTracking, lastUpdate, batteryLevel, temperature, errors } = status;

  const getTemperatureColor = (temp?: number) => {
    if (!temp) return 'text-muted-foreground';
    if (temp > 50) return 'text-red-500';
    if (temp > 40) return 'text-orange-500';
    return 'text-green-500';
  };

  const getBatteryColor = (level?: number) => {
    if (!level) return 'text-muted-foreground';
    if (level < 20) return 'text-red-500';
    if (level < 50) return 'text-orange-500';
    return 'text-green-500';
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <CardTitle className="text-base sm:text-2xl">System Status</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Device health and diagnostics</CardDescription>
          </div>
          <Badge variant={isOnline ? "default" : "destructive"} className="flex items-center gap-1 shrink-0 text-[10px] sm:text-xs">
            {isOnline ? <Wifi className="h-2.5 w-2.5 sm:h-3 sm:w-3" /> : <WifiOff className="h-2.5 w-2.5 sm:h-3 sm:w-3" />}
            {isOnline ? "Online" : "Offline"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 sm:space-y-6">
          {/* Status Grid */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-secondary rounded-lg">
              {isOnline ? (
                <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-500 shrink-0" />
              ) : (
                <XCircle className="h-4 w-4 sm:h-5 sm:w-5 text-red-500 shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Connection</p>
                <p className="text-xs sm:text-sm font-semibold truncate">
                  {isOnline ? 'Connected' : 'Disconnected'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-secondary rounded-lg">
              <Radio className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${isTracking ? 'text-blue-500' : 'text-muted-foreground'}`} />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Tracking</p>
                <p className="text-xs sm:text-sm font-semibold truncate">
                  {isTracking ? 'Active' : 'Inactive'}
                </p>
              </div>
            </div>
          </div>

          {/* Metrics */}
          <div className="space-y-2 sm:space-y-3">
            {temperature !== undefined && (
              <div className="flex items-center justify-between p-2 sm:p-3 bg-muted/50 rounded-lg gap-2">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <Thermometer className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${getTemperatureColor(temperature)}`} />
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground">Temperature</p>
                    <p className="text-base sm:text-lg font-semibold">{temperature.toFixed(1)}°C</p>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  {temperature > 50 && (
                    <Badge variant="destructive" className="text-[10px] sm:text-xs">High</Badge>
                  )}
                  {temperature > 40 && temperature <= 50 && (
                    <Badge variant="outline" className="text-[10px] sm:text-xs">Warm</Badge>
                  )}
                  {temperature <= 40 && (
                    <Badge variant="secondary" className="text-[10px] sm:text-xs">Normal</Badge>
                  )}
                </div>
              </div>
            )}

            {batteryLevel !== undefined && (
              <div className="flex items-center justify-between p-2 sm:p-3 bg-muted/50 rounded-lg gap-2">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <Battery className={`h-4 w-4 sm:h-5 sm:w-5 shrink-0 ${getBatteryColor(batteryLevel)}`} />
                  <div className="min-w-0">
                    <p className="text-[10px] sm:text-xs text-muted-foreground">Battery Level</p>
                    <p className="text-base sm:text-lg font-semibold">{batteryLevel.toFixed(0)}%</p>
                  </div>
                </div>
                <div className="w-16 sm:w-24 h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden shrink-0">
                  <div
                    className={`h-full transition-all ${
                      batteryLevel < 20
                        ? 'bg-red-500'
                        : batteryLevel < 50
                        ? 'bg-orange-500'
                        : 'bg-green-500'
                    }`}
                    style={{ width: `${batteryLevel}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between p-2 sm:p-3 bg-muted/50 rounded-lg gap-2">
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Last Update</p>
                <p className="text-xs sm:text-sm font-semibold">
                  {new Date(lastUpdate).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit'
                  })}
                </p>
              </div>
              <Badge variant="outline" className="text-[10px] sm:text-xs shrink-0">
                {Math.floor((Date.now() - new Date(lastUpdate).getTime()) / 1000)}s ago
              </Badge>
            </div>
          </div>

          {/* Errors and Alerts */}
          {errors.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs sm:text-sm font-semibold flex items-center gap-2">
                <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 text-orange-500" />
                Active Alerts ({errors.length})
              </h4>
              <div className="space-y-2 max-h-24 sm:max-h-32 overflow-y-auto">
                {errors.map((error) => (
                  <div
                    key={error.id}
                    className={`p-2 sm:p-3 rounded-lg border ${
                      error.severity === 'critical'
                        ? 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800'
                        : error.severity === 'error'
                        ? 'bg-orange-50 dark:bg-orange-950/30 border-orange-200 dark:border-orange-800'
                        : 'bg-yellow-50 dark:bg-yellow-950/30 border-yellow-200 dark:border-yellow-800'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <Badge
                          variant={error.severity === 'critical' ? 'destructive' : 'outline'}
                          className="text-[10px] sm:text-xs mb-1"
                        >
                          {error.severity.toUpperCase()}
                        </Badge>
                        <p className="text-xs sm:text-sm font-medium truncate">{error.message}</p>
                        <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">
                          {new Date(error.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {errors.length === 0 && (
            <div className="p-3 sm:p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 dark:text-green-400 shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-semibold text-green-900 dark:text-green-100">All Systems Normal</p>
                  <p className="text-[10px] sm:text-xs text-green-700 dark:text-green-300">No active alerts or warnings</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
