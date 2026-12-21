export interface ISystemHealth {
  status: "healthy" | "degraded";
  timestamp: string;
  system: {
    platform: string;
    arch: string;
    nodeVersion: string;
    uptimeSeconds: number;
    osUptimeSeconds: number;
  };
  cpu: {
    cores: number;
    loadAverage: {
      "1m": number;
      "5m": number;
      "15m": number;
    };
  };
  memory: {
    totalBytes: number;
    freeBytes: number;
    usedBytes: number;
    usagePercent: number;
    process: {
      rssBytes: number;
      heapTotalBytes: number;
      heapUsedBytes: number;
      externalBytes: number;
    };
  };
  database: {
    status: "up" | "down";
    latencyMs: number;
    error?: string;
  };
  storage: {
    uploadsDir: string;
    exists: boolean;
    totalBytes: number;
    totalMb: number;
    fileCount: number;
  };
}

export interface IBackupFile {
  filename: string;
  sizeBytes?: number;
  sizeMb?: number;
  sizeMB?: number;
  createdAt: string;
  type?: string;
  trigger?: "manual" | "scheduled";
}

export type CloudinaryConfigSource = "database" | "env" | "unconfigured";

export interface ICloudinarySettings {
  isEnabled: boolean;
  cloudName: string;
  apiKey: string;
  hasApiSecret: boolean;
  apiSecretMasked: string;
  defaultFolder: string;
  source: CloudinaryConfigSource;
}

export interface IUpdateCloudinarySettingsPayload {
  cloudName: string;
  apiKey: string;
  apiSecret?: string;
  defaultFolder?: string;
  isEnabled?: boolean;
}

export interface ITestCloudinarySettingsPayload {
  cloudName?: string;
  apiKey?: string;
  apiSecret?: string;
  defaultFolder?: string;
}

export type ICloudinaryTestResult =
  | {
      ok: true;
      status: string;
      cloudName: string;
    }
  | {
      ok: false;
      message: string;
    };
