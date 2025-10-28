/**
 * Core data types for AURA - Emotional Wellness Tracker
 */

// User types
export interface User {
  id: string;
  email: string;
  ageBracket?: string;
  region?: string;
  createdAt: Date;
}

// Episode types
export type EpisodeSource = 'on_device_audio' | 'wearable' | 'manual';
export type EmotionLabel = 'stress' | 'sadness' | 'frustration' | 'exhaustion' | 'none';

export interface Episode {
  id: string;
  userId: string;
  startTs: Date;
  endTs?: Date;
  source: EpisodeSource;
  labelAi?: EmotionLabel;
  labelUser?: EmotionLabel;
  intensity: number; // 0.0-1.0
  confidence?: number; // 0.0-1.0
  features?: Record<string, any>;
  context?: Record<string, any>;
}

// Check-in types
export interface CheckIn {
  id: string;
  userId: string;
  ts: Date;
  mood: number; // -2 to +2
  tags?: string[];
  note?: string;
}

// Intervention types
export type InterventionType = 'breathing' | 'grounding' | 'reframe' | 'walking' | 'journaling';
export type InterventionOutcome = 'completed' | 'skipped' | 'abandoned';

export interface Intervention {
  id: string;
  slug: string;
  type: InterventionType;
  title: string;
  description: string;
  durationSeconds: number;
  content: {
    instructions?: string[];
    audioUrl?: string;
    hapticPattern?: string;
    script?: string;
  };
}

export interface InterventionEvent {
  id: string;
  userId: string;
  interventionId: string;
  ts: Date;
  outcome: InterventionOutcome;
  effectivenessRating?: number; // 1-5
  feedback?: string;
}

// Consent types
export type ConsentType = 'microphone' | 'wearable_data' | 'cloud_sync' | 'analytics';

export interface Consent {
  id: string;
  userId: string;
  consentType: ConsentType;
  grantedAt: Date;
  scope?: Record<string, any>;
}

// Preferences types
export interface UserPreferences {
  notifications: {
    checkinReminders: boolean;
    weeklyReport: boolean;
    interventionSuggestions: boolean;
  };
  quietHours?: {
    start: string; // HH:MM format
    end: string; // HH:MM format
  };
  lowStimulusMode: boolean;
}

// Weekly insights types
export interface WeeklyInsights {
  weekStart: Date;
  weekEnd: Date;
  episodeCount: number;
  averageIntensity: number;
  timeOfDayHeatmap: Record<number, number>; // hour -> count
  topTriggers: Array<{ tag: string; count: number }>;
  effectiveInterventions: Array<{ intervention: Intervention; avgRating: number }>;
  suggestedHabit?: string;
  correlations?: Array<{
    factor: string;
    correlation: number;
    description: string;
  }>;
}

// Wearable integration types
export type WearableProvider = 'healthkit' | 'googlefit' | 'fitbit' | 'oura';

export interface WearableIntegration {
  id: string;
  userId: string;
  provider: WearableProvider;
  scopes: string[];
  status: 'pending' | 'active' | 'inactive' | 'error';
  createdAt: Date;
}

// Local database types for SQLite
export interface LocalEpisode extends Omit<Episode, 'startTs' | 'endTs'> {
  startTs: number; // Unix timestamp
  endTs?: number; // Unix timestamp
  syncStatus: 'pending' | 'synced' | 'failed';
}

export interface LocalCheckIn extends Omit<CheckIn, 'ts'> {
  ts: number; // Unix timestamp
  syncStatus: 'pending' | 'synced' | 'failed';
}
