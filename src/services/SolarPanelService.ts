import type { SolarPanelAdapter, AdapterConfig } from './adapters/SolarPanelAdapter';
import { MockSolarPanelAdapter } from './adapters/MockSolarPanelAdapter';
import { RealSolarPanelAdapter } from './adapters/RealSolarPanelAdapter';

export type AdapterType = 'mock' | 'real';

export class SolarPanelService {
  private static instance: SolarPanelAdapter | null = null;
  private static adapterType: AdapterType = 'mock';

  static initialize(type: AdapterType = 'mock', config?: AdapterConfig): SolarPanelAdapter {
    if (this.instance) {
      this.instance.disconnect();
    }

    this.adapterType = type;

    switch (type) {
      case 'real':
        this.instance = new RealSolarPanelAdapter(config || {});
        break;
      case 'mock':
      default:
        this.instance = new MockSolarPanelAdapter(config);
        break;
    }

    this.instance.connect();
    return this.instance;
  }

  static getInstance(): SolarPanelAdapter {
    if (!this.instance) {
      this.instance = new MockSolarPanelAdapter();
      this.instance.connect();
    }
    return this.instance;
  }

  static getAdapterType(): AdapterType {
    return this.adapterType;
  }

  static async shutdown(): Promise<void> {
    if (this.instance) {
      await this.instance.disconnect();
      this.instance = null;
    }
  }
}
