import { useEffect, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { QuickStatsWidget } from '@/components/widgets/QuickStatsWidget';
import { PanelOrientationWidget } from '@/components/widgets/PanelOrientationWidget';
import { CurrentEnergyWidget } from '@/components/widgets/CurrentEnergyWidget';
import { EnergyHistoryChart } from '@/components/widgets/EnergyHistoryChart';
import { EnergyPredictionWidget } from '@/components/widgets/EnergyPredictionWidget';
import { SystemStatusWidget } from '@/components/widgets/SystemStatusWidget';
import { WeatherWidget } from '@/components/widgets/WeatherWidget';
import { SunPositionWidget } from '@/components/widgets/SunPositionWidget';
import { EnvironmentalImpactWidget } from '@/components/widgets/EnvironmentalImpactWidget';
import { ExportDataWidget } from '@/components/widgets/ExportDataWidget';
import {
  useSolarPanelRealtime,
  useSolarPanelHistory,
  useSolarPanelStatistics,
  useSolarPanelPredictions,
} from '@/hooks/useSolarPanel';
import { SolarPanelService } from '@/services/SolarPanelService';

function App() {
  useEffect(() => {
    SolarPanelService.initialize('mock', {
      refreshInterval: 2000,
    });

    return () => {
      SolarPanelService.shutdown();
    };
  }, []);

  const { data: realtimeData } = useSolarPanelRealtime();

  const timeRange = useMemo(() => {
    const end = new Date();
    const start = new Date();
    start.setHours(start.getHours() - 24);
    return { start, end };
  }, []);

  const { data: historyData } = useSolarPanelHistory(timeRange);
  const { data: statistics } = useSolarPanelStatistics(timeRange);
  const { data: predictions } = useSolarPanelPredictions(30);

  const todayEnergy = statistics?.total || 0;
  const currentPower = realtimeData?.energy.current || 0;
  const efficiency = (currentPower / 200) * 100;
  const hour = new Date().getHours();
  const uptime = hour >= 6 && hour <= 18 ? hour - 6 : 0;

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        {/* Section: Overview */}
        <section id="overview" className="scroll-mt-20 space-y-6">
          <QuickStatsWidget
            currentPower={currentPower}
            todayEnergy={todayEnergy}
            efficiency={efficiency}
            uptime={uptime}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 auto-rows-fr">
            <div className="min-h-[300px]">
              <CurrentEnergyWidget energy={realtimeData?.energy || null} />
            </div>
            <div className="min-h-[300px]">
              <PanelOrientationWidget orientation={realtimeData?.orientation || null} />
            </div>
            <div className="min-h-[300px] md:col-span-2 xl:col-span-1">
              <SystemStatusWidget status={realtimeData?.status || null} />
            </div>
          </div>
        </section>

        {/* Section: Environment */}
        <section id="environment" className="scroll-mt-20 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6 auto-rows-fr">
          <div className="min-h-[350px]">
            <SunPositionWidget
              horizontalAngle={realtimeData?.orientation?.horizontal || 90}
              verticalAngle={realtimeData?.orientation?.vertical || 45}
            />
          </div>
          <div className="min-h-[350px]">
            <WeatherWidget />
          </div>
          <div className="min-h-[350px] md:col-span-2 xl:col-span-1">
            <EnvironmentalImpactWidget totalEnergyKwh={todayEnergy / 1000} />
          </div>
        </section>

        {/* Section: Analytics */}
        <section id="analytics" className="scroll-mt-20">
          <EnergyHistoryChart
            data={historyData}
            statistics={statistics}
            timeRange="Last 24 Hours"
          />
        </section>

        {/* Section: Forecast */}
        <section id="forecast" className="scroll-mt-20 grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-2">
            <EnergyPredictionWidget predictions={predictions} days={30} />
          </div>
          <div className="min-h-[300px]">
            <ExportDataWidget historicalData={historyData} predictions={predictions} />
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}

export default App;
