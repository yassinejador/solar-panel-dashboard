import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Cloud, Sun, CloudRain, CloudSnow, Wind, Droplets, Thermometer } from 'lucide-react';

interface WeatherData {
  condition: 'sunny' | 'cloudy' | 'partly-cloudy' | 'rainy' | 'snowy';
  temperature: number;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  solarIrradiance: number;
}

export function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    // Simulate weather data - replace with actual weather API
    const generateMockWeather = (): WeatherData => {
      const hour = new Date().getHours();
      const conditions: WeatherData['condition'][] = ['sunny', 'partly-cloudy', 'cloudy'];
      const condition = hour >= 6 && hour <= 18 ? conditions[Math.floor(Math.random() * 2)] : 'cloudy';

      return {
        condition,
        temperature: 20 + Math.random() * 15,
        humidity: 40 + Math.random() * 30,
        windSpeed: 5 + Math.random() * 15,
        uvIndex: condition === 'sunny' ? 6 + Math.random() * 4 : condition === 'partly-cloudy' ? 3 + Math.random() * 3 : 1 + Math.random() * 2,
        solarIrradiance: condition === 'sunny' ? 800 + Math.random() * 200 : condition === 'partly-cloudy' ? 400 + Math.random() * 200 : 100 + Math.random() * 100,
      };
    };

    setWeather(generateMockWeather());
    const interval = setInterval(() => {
      setWeather(generateMockWeather());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const getWeatherIcon = (condition: WeatherData['condition']) => {
    switch (condition) {
      case 'sunny':
        return <Sun className="h-8 w-8 sm:h-12 sm:w-12 text-yellow-500" />;
      case 'partly-cloudy':
        return <Cloud className="h-8 w-8 sm:h-12 sm:w-12 text-gray-400" />;
      case 'cloudy':
        return <Cloud className="h-8 w-8 sm:h-12 sm:w-12 text-gray-500" />;
      case 'rainy':
        return <CloudRain className="h-8 w-8 sm:h-12 sm:w-12 text-blue-500" />;
      case 'snowy':
        return <CloudSnow className="h-8 w-8 sm:h-12 sm:w-12 text-blue-300" />;
    }
  };

  const getSolarCondition = (irradiance: number) => {
    if (irradiance > 700) return { label: 'Excellent', color: 'bg-green-500' };
    if (irradiance > 400) return { label: 'Good', color: 'bg-yellow-500' };
    return { label: 'Low', color: 'bg-orange-500' };
  };

  if (!weather) {
    return (
      <Card className="h-full">
        <CardHeader className="pb-2 sm:pb-6">
          <CardTitle className="text-base sm:text-2xl">Weather</CardTitle>
          <CardDescription className="text-xs sm:text-sm">Current conditions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-32 text-muted-foreground text-sm">
            Loading weather...
          </div>
        </CardContent>
      </Card>
    );
  }

  const solarCondition = getSolarCondition(weather.solarIrradiance);

  return (
    <Card className="h-full">
      <CardHeader className="pb-2 sm:pb-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <CardTitle className="text-base sm:text-2xl">Weather</CardTitle>
            <CardDescription className="text-xs sm:text-sm">Current conditions</CardDescription>
          </div>
          <Badge variant="secondary" className={`${solarCondition.color} text-white text-[10px] sm:text-xs`}>
            {solarCondition.label} Solar
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4 sm:space-y-6">
          {/* Main Weather Display */}
          <div className="flex items-center justify-between p-3 sm:p-4 bg-linear-to-br from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20 rounded-lg">
            <div className="flex items-center gap-3 sm:gap-4">
              {getWeatherIcon(weather.condition)}
              <div>
                <p className="text-2xl sm:text-4xl font-bold">{weather.temperature.toFixed(0)}°C</p>
                <p className="text-xs sm:text-sm text-muted-foreground capitalize">{weather.condition.replace('-', ' ')}</p>
              </div>
            </div>
          </div>

          {/* Weather Details */}
          <div className="grid grid-cols-2 gap-2 sm:gap-3">
            <div className="flex items-center gap-2 p-2 sm:p-3 bg-secondary rounded-lg">
              <Droplets className="h-4 w-4 sm:h-5 sm:w-5 text-blue-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Humidity</p>
                <p className="text-sm sm:text-base font-semibold">{weather.humidity.toFixed(0)}%</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 sm:p-3 bg-secondary rounded-lg">
              <Wind className="h-4 w-4 sm:h-5 sm:w-5 text-gray-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Wind</p>
                <p className="text-sm sm:text-base font-semibold">{weather.windSpeed.toFixed(0)} km/h</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 sm:p-3 bg-secondary rounded-lg">
              <Sun className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">UV Index</p>
                <p className="text-sm sm:text-base font-semibold">{weather.uvIndex.toFixed(1)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 p-2 sm:p-3 bg-secondary rounded-lg">
              <Thermometer className="h-4 w-4 sm:h-5 sm:w-5 text-orange-500 shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground">Irradiance</p>
                <p className="text-sm sm:text-base font-semibold">{weather.solarIrradiance.toFixed(0)} W/m²</p>
              </div>
            </div>
          </div>

          {/* Solar Production Potential */}
          <div className="p-2 sm:p-3 bg-muted/50 rounded-lg border border-border">
            <div className="flex justify-between items-center mb-1 sm:mb-2">
              <span className="text-[10px] sm:text-xs text-muted-foreground">Solar Production Potential</span>
              <span className="text-xs sm:text-sm font-semibold">{((weather.solarIrradiance / 1000) * 100).toFixed(0)}%</span>
            </div>
            <div className="h-1.5 sm:h-2 bg-secondary rounded-full overflow-hidden">
              <div
                className={`h-full transition-all ${solarCondition.color}`}
                style={{ width: `${(weather.solarIrradiance / 1000) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
