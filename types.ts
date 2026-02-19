
export interface ScanResult {
  id: string;
  filename: string;
  timestamp: string;
  probability: number; // 0-100
  verdict: 'REAL' | 'FAKE' | 'UNCERTAIN';
  processingTime: number; // ms
  mediaType: 'VIDEO' | 'IMAGE' | 'AUDIO';
  artifacts: {
    visual: number; // 0-100 confidence (Spatial for Image/Video, Biometric for Audio)
    audio: number; // 0-100 confidence (LipSync for Video, Spectral for Audio)
    metadata: number; // 0-100 confidence
  };
  details: {
    spatialScore: number;
    frequencyScore: number;
    lipSyncScore: number;
    metadataScore?: number;
    noiseFloor?: number;
  };
  blockchain: {
    txHash: string;
    merkleRoot: string;
    verified: boolean;
  };
  // Enterprise fields
  riskTags?: string[];
  investigatorNotes?: string;
  fraudScore?: number;
  caseId?: string;
}

export enum AppView {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  MEDIA_INTEL = 'MEDIA_INTEL', // Detection Center
  FORENSICS = 'FORENSICS', // Forensics Lab
  RESEARCH = 'RESEARCH',
  THREAT_DEFENSE = 'THREAT_DEFENSE', // Threat Intelligence
  BLOCKCHAIN = 'BLOCKCHAIN', // Authenticity & Provenance
  FRAUD_COMPLIANCE = 'FRAUD_COMPLIANCE', // New
  INFRASTRUCTURE = 'INFRASTRUCTURE', // Infrastructure & DevOps
  ACCESS_CONTROL = 'ACCESS_CONTROL',
  BILLING = 'BILLING', // New
  BILLING_CHECKOUT = 'BILLING_CHECKOUT', // New
  CONTACT_SALES = 'CONTACT_SALES', // New
  SETTINGS = 'SETTINGS',
  SOCIAL_INTEGRATIONS = 'SOCIAL_INTEGRATIONS', // New Social Media Integration
}

export interface MetricPoint {
  time: string;
  value: number;
}

export interface NavItem {
  id: AppView;
  label: string;
  icon: any;
  category?: string;
}