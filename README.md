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

## IoT Integration

### Architecture

```
IoT Device (ESP32/Pi)  --->  RealSolarPanelAdapter  --->  Dashboard (React)
```

### Switch from Mock to Real Device

```typescript
// src/App.tsx
SolarPanelService.initialize('real', {
  apiBaseUrl: 'http://your-device-ip:port/api',
  wsUrl: 'ws://your-device-ip:port/ws'
});
```

### Required API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/current` | GET | Real-time orientation, energy, status |
| `/api/history?start=&end=` | GET | Historical power/energy data |
| `/api/statistics?start=&end=` | GET | Total, average, peak stats |
| `/api/predictions?days=` | GET | Energy forecast |

### Example Device Response (GET /api/current)

```json
{
  "orientation": { "horizontal": 90.5, "vertical": 45.2 },
  "energy": { "current": 150.5, "voltage": 12.6, "current_amperage": 11.94 },
  "status": {
    "isOnline": true,
    "isTracking": true,
    "temperature": 35.2,
    "batteryLevel": 85,
    "lastUpdate": "2024-01-15T10:30:00Z",
    "errors": []
  }
}
```

### WebSocket (Real-time Updates)

Device sends:
```json
{ "type": "data", "payload": { "orientation": {...}, "energy": {...}, "status": {...} } }
```

### Implement Real Adapter

Edit `src/services/adapters/RealSolarPanelAdapter.ts`:

```typescript
async getCurrentData(): Promise<SolarPanelData> {
  const response = await fetch(`${this.config.apiBaseUrl}/current`);
  return response.json();
}

subscribeToRealTimeUpdates(callback: (data: SolarPanelData) => void) {
  this.ws = new WebSocket(this.config.wsUrl);
  this.ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.type === 'data') callback(msg.payload);
  };
  return () => this.ws?.close();
}
```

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
