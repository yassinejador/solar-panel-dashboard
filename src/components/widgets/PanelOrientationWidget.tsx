import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { PanelOrientation } from '@/types/solar-panel.types';
import { Compass, MoveVertical } from 'lucide-react';

interface PanelOrientationWidgetProps {
  orientation: PanelOrientation | null;
}

export function PanelOrientationWidget({ orientation }: PanelOrientationWidgetProps) {
  if (!orientation) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-2 sm:pb-6">
          <CardTitle className="text-base sm:text-2xl">Panel Orientation</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Real-time tracking position</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-48 sm:h-64 text-muted-foreground text-sm">
            Loading orientation data...
          </div>
        </CardContent>
      </Card>
    );
  }

  const { horizontal, vertical } = orientation;

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <CardTitle className="text-base sm:text-2xl">Panel Orientation</CardTitle>
        <CardDescription className="text-xs sm:text-sm">Real-time tracking position</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 sm:space-y-6">
          {/* Visual representation */}
          <div className="relative h-36 sm:h-48 bg-linear-to-b from-blue-100 to-blue-50 dark:from-blue-950 dark:to-blue-900 rounded-lg overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              {/* Sun position indicator */}
              <div
                className="absolute w-8 h-8 sm:w-12 sm:h-12 bg-yellow-400 rounded-full shadow-lg"
                style={{
                  left: `${(horizontal / 180) * 100}%`,
                  top: `${100 - (vertical / 180) * 100}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                <div className="absolute inset-0 bg-yellow-300 rounded-full animate-pulse opacity-50"></div>
              </div>

              {/* Panel representation */}
              <div className="relative">
                <div
                  className="w-20 h-14 sm:w-32 sm:h-24 bg-linear-to-br from-gray-700 to-gray-900 border-2 border-primary rounded-sm shadow-xl"
                  style={{
                    transform: `perspective(500px) rotateY(${(horizontal - 90) * 0.5}deg) rotateX(${(vertical - 45) * 0.3}deg)`,
                  }}
                >
                  <div className="absolute inset-0.5 sm:inset-1 grid grid-cols-2 gap-0.5 sm:gap-1">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="bg-blue-900 opacity-80 rounded-sm"></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Angle indicators */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4">
            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-secondary rounded-lg">
              <Compass className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Horizontal</p>
                <p className="text-lg sm:text-2xl font-bold truncate">{horizontal.toFixed(1)}°</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-secondary rounded-lg">
              <MoveVertical className="h-4 w-4 sm:h-5 sm:w-5 text-primary shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Vertical</p>
                <p className="text-lg sm:text-2xl font-bold truncate">{vertical.toFixed(1)}°</p>
              </div>
            </div>
          </div>

          {/* Progress bars */}
          <div className="space-y-2 sm:space-y-3">
            <div>
              <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground mb-1">
                <span>Horizontal (0° - 180°)</span>
                <span>{horizontal.toFixed(1)}°</span>
              </div>
              <div className="h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-blue-500 to-primary transition-all duration-300"
                  style={{ width: `${(horizontal / 180) * 100}%` }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-[10px] sm:text-xs text-muted-foreground mb-1">
                <span>Vertical (0° - 180°)</span>
                <span>{vertical.toFixed(1)}°</span>
              </div>
              <div className="h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-linear-to-r from-green-500 to-primary transition-all duration-300"
                  style={{ width: `${(vertical / 180) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
