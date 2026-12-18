export type JobStatus = 'active' | 'closed';

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  minExperience: number;
  salary: string;
  description: string;
  requirements: string[];
  status: JobStatus;
  date: string;
}

export interface JobInput {
  id?: string;
  title: string;
  department: string;
  location: string;
  type: string;
  minExperience: number;
  salary: string;
  description: string;
  requirements: string[];
  status?: JobStatus;
  date?: string;
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
  noticePeriod: string;
  note?: string;
  resumeFileName?: string;
  resumeFileSize?: string;
  resumeDataUrl?: string;
  resumeUrl?: string;
  submittedAt: string;
  isNew?: boolean;
}

export interface JobApplicationInput {
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  experience: string;
  noticePeriod: string;
  note?: string;
  resumeFileName?: string;
  resumeFileSize?: string;
  resumeDataUrl?: string;
}

export interface SupabaseConfig {
  url: string;
  key: string;
}

export interface PasscodeUpdateResult {
  success: boolean;
  error?: string;
}
