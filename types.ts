
export interface CriticalContextItem {
  title: string;
  content: string;
}

export interface HealthCrisis {
  diagnoses: string;
  symptoms: string[];
}

export interface LegalAction {
  id: number;
  title: string;
  contacts: string[];
  script: string;
  completed: boolean;
  isCustom?: boolean;
}

export interface LegalPlan {
  fileNumber: string;
  hearingDate: string;
  actions: LegalAction[];
}

export interface EvidenceItem {
  id: number;
  type: "LEGAL" | "MEDICAL" | "POLICE" | "SYSTEMIC" | "PERSONAL";
  date: string;
  doc: string;
  relevance: string;
}

export interface TrackerData {
  impactStatement: string;
  criticalContext: CriticalContextItem[];
  healthCrisis: HealthCrisis;
  legalPlan: LegalPlan;
  evidence: EvidenceItem[];
}

export type TranscriptionStatus = 'idle' | 'pending' | 'success' | 'error';

export interface UploadedFile {
  id: string;
  file: File;
  name: string;
  type: string;
  url: string;
  transcription: string;
  transcriptionStatus: TranscriptionStatus;
}

export enum ActiveTab {
  Dashboard = 'dashboard',
  EvidenceLocker = 'evidencelocker',
}