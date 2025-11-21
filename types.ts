export enum DeviceType {
  LIGHT = 'LIGHT',
  FAN = 'FAN',
  LOCK = 'LOCK',
  THERMOSTAT = 'THERMOSTAT'
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  isOn: boolean;
  value?: number; // For thermostat target or fan speed
  roomId: string;
  powerUsageWatts: number;
}

export interface SensorData {
  timestamp: number;
  temperature: number;
  humidity: number;
  motionDetected: boolean;
  energyConsumption: number;
}

export interface AutomationRule {
  id: string;
  name: string;
  enabled: boolean;
  condition: (sensors: SensorData) => boolean;
  action: (devices: Device[]) => Partial<Device>[]; // Returns updates to devices
  description: string;
}

export interface AIPrediction {
  predictedTempNextHour: number;
  energyTips: string[];
  anomalyDetected: boolean;
  timestamp: string;
}