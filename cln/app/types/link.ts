export interface User {
  id: number;
  username: string;
  displayName: string;
  email?: string;
  passwordUpdateRequired: boolean;
  locked: boolean;
  credentialVersion: number;
  authStrategy: 'database' | 'openid';
  isAdmin: boolean;
}

export interface CreateLinkDto {
  originalUrl: string;
  description?: string;
  startDateTime?: string; // ISO 8601 format
  endDateTime?: string;   // ISO 8601 format
  withLogo?: boolean;
  qrSubtitle?: string;
}

export interface UpdateLinkDto {
  originalUrl?: string;
  description?: string;
  enabled?: boolean;
  startDateTime?: string; // ISO 8601 format
  endDateTime?: string;   // ISO 8601 format
  withLogo?: boolean;
  qrSubtitle?: string;
}

export interface LinkEntry {
  id: number;
  shortCode: string;
  originalUrl: string;
  description?: string;
  enabled: boolean;
  pageTitle?: string;
  securityLevel: 'safe' | 'moderate' | 'risky' | 'dangerous';
  startDateTime?: string; // ISO 8601 format
  endDateTime?: string;   // ISO 8601 format
  withLogo: boolean;
  qrSubtitle?: string;
  accessCount: number;
  createdAt: string; // ISO 8601 format
  updatedAt: string; // ISO 8601 format
  securityLevelUpdatedAt: string; // ISO 8601 format
  createdBy: User;
  createdById: number;
}

export interface LinkAccessResponse {
  id: number;
  shortCode: string;
  originalUrl: string;
  description?: string;
  pageTitle?: string;
  securityLevel: 'safe' | 'moderate' | 'risky' | 'dangerous';
  securityLevelUpdatedAt: string; // ISO 8601 format
  isActive: boolean;
  accessCount: number;
}