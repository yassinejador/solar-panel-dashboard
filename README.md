# Solar Panel Tracker Dashboard

React dashboard for a dual-axis solar panel tracking system.

## Quick Start

```bash
npm install
npm run dev
```

## Calculations

### Power & Energy
- **Power (W)** = Voltage (V) x Current (A)
- **Energy (Wh)** = Power (W) x Time (h)
- **Efficiency (%)** = (Current Power / Max Capacity) x 100

### Environmental Impact
- **CO2 Saved (kg)** = Energy (kWh) x 0.5 (grid emission factor)
- **Trees Equivalent** = CO2 Saved / 21 kg (annual CO2 absorption per tree)
- **Car km Equivalent** = CO2 Saved / 0.21 kg (CO2 per km)
- **Home Days Powered** = Energy (kWh) / 30 kWh (avg daily consumption)

### Sun Position
- **Day Progress** = (Current Time - Sunrise) / (Sunset - Sunrise)
- **Sun Arc**: X = 10 + (progress x 80), Y = 80 - sin(progress x pi) x 60

### Panel Orientation
- **Horizontal (Azimuth)**: 0 to 180 degrees (East to West)
- **Vertical (Elevation)**: 0 to 180 degrees (Flat to Vertical)

## Project Structure

```
src/
├── services/adapters/
│   ├── SolarPanelAdapter.ts      # Interface
│   ├── MockSolarPanelAdapter.ts  # Development
│   └── RealSolarPanelAdapter.ts  # IoT device
├── hooks/useSolarPanel.ts        # React hooks
├── components/widgets/           # Dashboard widgets
└── types/solar-panel.types.ts    # TypeScript types
```
