export type Language = 'el' | 'tr' | 'en';

export type Community = 'greek-cypriot' | 'turkish-cypriot' | 'other' | 'prefer-not-to-say';

export interface DemographicData {
  community: Community;
  ageRange: string;
  region: string;
  gender: string;
}

export interface SimulationState {
  territory: {
    northPercentage: number;
  };
  governance: {
    model: string;
    presidency: string;
    legislature: string;
    vetoScope: string;
  };
  property: {
    restitutionPercentage: number;
    compensationModel: string;
    occupantProtection: string;
    timelineYears: number;
    internationalFund: number;
  };
  security: {
    guarantorSystem: string;
    troopPresence: string;
    troopTimeline: number;
    euRole: string;
    demilitarization: string;
  };
}

export interface PackageSubmission extends SimulationState {
  sessionId: string;
  createdAt: any; // Firestore Timestamp
  language: Language;
  community: Community;
  ageRange: string;
  region: string;
  gender: string;
  reasoningText?: string;
}

export interface PromptResponse {
  sessionId: string;
  promptId: string;
  createdAt: any;
  language: Language;
  community: Community;
  ageRange: string;
  region: string;
  gender: string;
  responseText: string;
}

export interface Prompt {
  id: string;
  textEl: string;
  textTr: string;
  textEn: string;
  active: boolean;
}
