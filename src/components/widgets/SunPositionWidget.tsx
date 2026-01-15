import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sunrise, Sunset, Sun } from 'lucide-react';

interface SunPositionWidgetProps {
  horizontalAngle: number;
  verticalAngle: number;
}

export function SunPositionWidget({ horizontalAngle, verticalAngle }: SunPositionWidgetProps) {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const currentTime = hours + minutes / 60;

  // Simulate sunrise/sunset times
  const sunrise = 6.5;
  const sunset = 18.5;
  const dayLength = sunset - sunrise;
  const dayProgress = Math.max(0, Math.min(1, (currentTime - sunrise) / dayLength));

  const isDaytime = hours >= 6 && hours <= 18;

  // Calculate sun position on arc (0 = sunrise, 0.5 = noon, 1 = sunset)
  const sunX = 10 + dayProgress * 80;
  const sunY = 80 - Math.sin(dayProgress * Math.PI) * 60;

  const formatTime = (decimalHours: number) => {
    const h = Math.floor(decimalHours);
    const m = Math.round((decimalHours - h) * 60);
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}`;
  };

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-2xl">Sun Position</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Current sun tracking</CardDescription>
          </div>
          <Badge variant={isDaytime ? "default" : "secondary"} className="text-[10px] sm:text-xs">
            {isDaytime ? 'Daytime' : 'Night'}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 sm:space-y-6">
          {/* Sun Arc Visualization */}
          <div className="relative h-32 sm:h-40 bg-linear-to-b from-sky-100 to-sky-50 dark:from-sky-950 dark:to-sky-900 rounded-lg overflow-hidden">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              {/* Horizon line */}
              <line x1="0" y1="80" x2="100" y2="80" stroke="currentColor" strokeWidth="0.5" className="text-muted-foreground/30" />

              {/* Sun arc path */}
              <path
                d="M 10 80 Q 50 10 90 80"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                strokeDasharray="2 2"
                className="text-yellow-400/50"
              />

              {/* Sun position */}
              {isDaytime && (
                <circle
                  cx={sunX}
                  cy={sunY}
                  r="6"
                  fill="#facc15"
                  className="drop-shadow-lg"
                >
                  <animate attributeName="r" values="6;7;6" dur="2s" repeatCount="indefinite" />
                </circle>
              )}
            </svg>

            {/* Ground */}
            <div className="absolute bottom-0 left-0 right-0 h-5 bg-green-200 dark:bg-green-900/50" />

            {/* Sun glow effect */}
            {isDaytime && (
              <div
                className="absolute w-16 h-16 sm:w-20 sm:h-20 bg-yellow-300/20 rounded-full blur-xl"
                style={{
                  left: `${sunX}%`,
                  top: `${sunY}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              />
            )}
          </div>

          {/* Sunrise/Sunset Times */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-orange-50 dark:bg-orange-950/30 rounded-lg border border-orange-200 dark:border-orange-800">
              <Sunrise className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Sunrise</p>
                <p className="text-sm sm:text-lg font-semibold">{formatTime(sunrise)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800">
              <Sunset className="h-4 w-4 sm:h-5 sm:w-5 text-purple-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Sunset</p>
                <p className="text-sm sm:text-lg font-semibold">{formatTime(sunset)}</p>
              </div>
            </div>
          </div>

          {/* Panel Alignment */}
          <div className="p-2 sm:p-3 bg-muted/50 rounded-lg border border-border">
            <div className="flex items-center gap-2 mb-2">
              <Sun className="h-4 w-4 text-primary" />
              <span className="text-xs sm:text-sm font-semibold">Panel Alignment</span>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div>
                <p className="text-[10px] sm:text-xs text-muted-foreground mb-0.5">Azimuth (H)</p>
                <p className="text-base sm:text-lg font-bold">{horizontalAngle.toFixed(1)}°</p>
              </div>
              <div>
                <p className="text-[10px] sm:text-xs text-muted-foreground mb-0.5">Elevation (V)</p>
                <p className="text-base sm:text-lg font-bold">{verticalAngle.toFixed(1)}°</p>
              </div>
            </div>
          </div>

          {/* Day Progress */}
          <div>
            <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground mb-1">
              <span>Day Progress</span>
              <span>{(dayProgress * 100).toFixed(0)}%</span>
            </div>
            <div className="h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full bg-linear-to-r from-orange-400 via-yellow-400 to-purple-400 transition-all"
                style={{ width: `${dayProgress * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
