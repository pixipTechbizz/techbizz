import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type {
  JobApplication,
  JobApplicationInput,
  JobInput,
  JobOpening,
  JobStatus,
  PasscodeUpdateResult,
  SupabaseConfig,
} from '@/types/career';

const STORAGE_KEY_JOBS = 'techbizz_jobs_v2';
const STORAGE_KEY_APPS = 'techbizz_applications_v2';
const STORAGE_KEY_SUPABASE = 'techbizz_supabase_credentials';
const STORAGE_KEY_PASSCODE = 'techbizz_hr_passcode';
const DEFAULT_PASSCODE = 'Techbizz@2026';

export const HR_WHATSAPP = '917838666145';
export const HR_PHONE_DISPLAY = '+91 78386 66145';
export const HR_EMAIL = 'hr@techbizzintegrators.com';

const DEFAULT_SUPABASE_CONFIG: SupabaseConfig = {
  url: 'https://lazueosmqfpaflrbshte.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxhenVlb3NtcWZwYWZscmJzaHRlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTMwMTIyMzEsImV4cCI6MjEwODU4ODIzMX0.FZf6v-RAGWHs9Y7QuhkL_3yp8j4qMhdZjNcT37iGdQQ',
};

export const DEFAULT_JOBS: JobOpening[] = [
  {
    id: 'job-site-eng-01',
    title: 'Site Engineer - LED Displays',
    department: 'Site Operations & Engineering',
    location: 'Ghaziabad, UP / Delhi NCR (On-Site)',
    type: 'Full-Time',
    minExperience: 2,
    salary: '₹25,000 - ₹45,000 / month',
    description:
      'Lead on-site installation, structural alignment, power distribution, and video processing setup for indoor and outdoor commercial LED video walls.',
    requirements: [
      'Hands-on experience in LED video wall cabinet assembly and power distribution',
      'Proficiency with video processors (NovaStar, Colorlight, Brompton)',
      'Willingness to travel for field installations and client commissioning',
      'Diploma or B.Tech in Electrical / Electronics or equivalent practical experience',
    ],
    status: 'active',
    date: '2026-10-22',
  },
  {
    id: 'job-autocad-02',
    title: 'AutoCAD & Structural Designer',
    department: 'Design & Engineering',
    location: 'Ghaziabad, UP (Headquarters)',
    type: 'Full-Time',
    minExperience: 1,
    salary: '₹25,000 - ₹40,000 / month',
    description:
      'Create detailed 2D/3D fabrication drawings, structural steel load calculations, and mounting layouts for architectural LED screens and DOOH billboards.',
    requirements: [
      'Proficiency in AutoCAD 2D/3D and structural layout design',
      'Understanding of steel truss fabrication, mounting brackets, and load distribution',
      'Coordination with site installation engineers and fabrication vendors',
      'Diploma/Degree in Mechanical / Civil / Architectural Drafting',
    ],
    status: 'active',
    date: '2026-10-24',
  },
  {
    id: 'job-sales-03',
    title: 'B2B Corporate Sales Executive (LED & CCTV)',
    department: 'Sales & Business Development',
    location: 'Delhi NCR / Hybrid',
    type: 'Full-Time',
    minExperience: 2,
    salary: '₹3.5 - 6.0 LPA + Commission',
    description:
      'Drive institutional and B2B project sales of large-format LED screens, control rooms, and enterprise CCTV solutions to architects, builders, and corporates.',
    requirements: [
      'Proven track record in B2B corporate sales, audio-visual (AV), or electronic security',
      'Strong relationship network with interior designers, corporate architects, and procurement heads',
      'Demonstrated capability in proposal presentation and client negotiations',
    ],
    status: 'active',
    date: '2026-10-25',
  },
];

let supabaseClient: SupabaseClient | null = null;

function hasBrowserStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

export function getSupabaseConfig(): SupabaseConfig {
  if (!hasBrowserStorage()) return DEFAULT_SUPABASE_CONFIG;
  const stored = window.localStorage.getItem(STORAGE_KEY_SUPABASE);
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as Partial<SupabaseConfig>;
      if (parsed.url && parsed.key) {
        return { url: parsed.url, key: parsed.key };
      }
    } catch {
      return DEFAULT_SUPABASE_CONFIG;
    }
  }
  return DEFAULT_SUPABASE_CONFIG;
}

export function getSupabaseClient(): SupabaseClient | null {
  if (supabaseClient) return supabaseClient;
  const config = getSupabaseConfig();
  if (config.url && config.key) {
    try {
      supabaseClient = createClient(config.url, config.key);
      return supabaseClient;
    } catch (e) {
      console.warn('Supabase init error, using local fallback:', e);
    }
  }
  return null;
}

function initJobs(): JobOpening[] {
  if (!hasBrowserStorage()) return DEFAULT_JOBS;
  const stored = window.localStorage.getItem(STORAGE_KEY_JOBS);
  if (!stored) {
    window.localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(DEFAULT_JOBS));
    return DEFAULT_JOBS;
  }
  try {
    return JSON.parse(stored) as JobOpening[];
  } catch {
    return DEFAULT_JOBS;
  }
}

function initApplications(): JobApplication[] {
  if (!hasBrowserStorage()) return [];
  const stored = window.localStorage.getItem(STORAGE_KEY_APPS);
  if (!stored) return [];
  try {
    return JSON.parse(stored) as JobApplication[];
  } catch {
    return [];
  }
}

interface SupabaseJobRow {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  min_experience?: number;
  minExperience?: number;
  salary: string;
  description: string;
  requirements?: string[] | string;
  status: JobStatus;
  created_at?: string;
}

interface SupabaseApplicationRow {
  id: string;
  job_id: string;
  job_title: string;
  full_name: string;
  email: string;
  phone: string;
  city?: string;
  experience: string;
  notice_period?: string;
  note?: string;
  resume_url?: string;
  resume_file_name?: string;
  submitted_at?: string;
}

export function getJobs(activeOnly = false): JobOpening[] {
  const jobs = initJobs().filter((j) => j.id !== 'system-hr-config');
  return activeOnly ? jobs.filter((j) => j.status === 'active') : jobs;
}

export async function getJobsAsync(activeOnly = false): Promise<JobOpening[]> {
  const client = getSupabaseClient();
  if (client) {
    try {
      let query = client.from('jobs').select('*').order('created_at', { ascending: false });
      if (activeOnly) {
        query = query.eq('status', 'active');
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        const rows = data as SupabaseJobRow[];
        const mapped: JobOpening[] = rows
          .filter((d) => d.id !== 'system-hr-config')
          .map((d) => ({
            id: d.id,
            title: d.title,
            department: d.department,
            location: d.location,
            type: d.type,
            minExperience: d.min_experience !== undefined ? d.min_experience : (d.minExperience ?? 0),
            salary: d.salary,
            description: d.description,
            requirements: Array.isArray(d.requirements)
              ? d.requirements
              : d.requirements
                ? [d.requirements]
                : [],
            status: d.status,
            date: d.created_at ? d.created_at.split('T')[0] : '2026-10-26',
          }));
        if (hasBrowserStorage()) {
          window.localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(mapped));
        }
        return mapped;
      }
    } catch (e) {
      console.warn('Supabase getJobs error, falling back to local:', e);
    }
  }
  return getJobs(activeOnly);
}

export function saveJobLocal(jobInput: JobInput): JobOpening {
  const jobs = initJobs();
  const saved: JobOpening = {
    id: jobInput.id || `job-${Date.now()}`,
    title: jobInput.title,
    department: jobInput.department,
    location: jobInput.location,
    type: jobInput.type,
    minExperience: jobInput.minExperience,
    salary: jobInput.salary,
    description: jobInput.description,
    requirements: jobInput.requirements,
    status: jobInput.status || 'active',
    date: jobInput.date || new Date().toISOString().split('T')[0],
  };

  if (jobInput.id) {
    const index = jobs.findIndex((j) => j.id === jobInput.id);
    if (index !== -1) {
      jobs[index] = { ...jobs[index], ...saved };
    } else {
      jobs.push(saved);
    }
  } else {
    jobs.unshift(saved);
  }

  if (hasBrowserStorage()) {
    window.localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(jobs));
  }
  return saved;
}

export async function saveJobAsync(jobInput: JobInput): Promise<JobOpening> {
  const savedLocal = saveJobLocal(jobInput);
  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('jobs').upsert({
        id: savedLocal.id,
        title: savedLocal.title,
        department: savedLocal.department,
        location: savedLocal.location,
        type: savedLocal.type,
        min_experience: savedLocal.minExperience,
        salary: savedLocal.salary,
        description: savedLocal.description,
        requirements: savedLocal.requirements,
        status: savedLocal.status,
      });
    } catch (e) {
      console.warn('Supabase saveJob error:', e);
    }
  }
  return savedLocal;
}

export function deleteJobLocal(id: string): boolean {
  const jobs = initJobs().filter((j) => j.id !== id);
  if (hasBrowserStorage()) {
    window.localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(jobs));
  }
  return true;
}

export async function deleteJobAsync(id: string): Promise<boolean> {
  deleteJobLocal(id);
  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('jobs').delete().eq('id', id);
    } catch (e) {
      console.warn('Supabase delete error:', e);
    }
  }
  return true;
}

export async function toggleJobStatusAsync(id: string): Promise<JobStatus | null> {
  const jobs = initJobs();
  const job = jobs.find((j) => j.id === id);
  if (!job) return null;

  job.status = job.status === 'active' ? 'closed' : 'active';
  if (hasBrowserStorage()) {
    window.localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(jobs));
  }
  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('jobs').update({ status: job.status }).eq('id', id);
    } catch (e) {
      console.warn('Supabase status update error:', e);
    }
  }
  return job.status;
}

export function submitApplicationLocal(appData: JobApplication): JobApplication {
  const apps = initApplications();
  apps.unshift(appData);
  if (hasBrowserStorage()) {
    window.localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(apps));
  }
  return appData;
}

export async function submitApplicationAsync(
  appInput: JobApplicationInput,
  rawFile?: File | null
): Promise<JobApplication> {
  const appData: JobApplication = {
    ...appInput,
    id: `app-${Date.now()}`,
    submittedAt: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
  };

  const client = getSupabaseClient();
  if (client && rawFile) {
    try {
      const fileExt = rawFile.name.split('.').pop() || 'pdf';
      const fileName = `${Date.now()}-${appData.fullName.replace(/\s+/g, '_')}.${fileExt}`;
      const filePath = `resumes/${fileName}`;

      const { error: uploadError } = await client.storage.from('resumes').upload(filePath, rawFile);
      if (!uploadError) {
        const { data: publicData } = client.storage.from('resumes').getPublicUrl(filePath);
        if (publicData?.publicUrl) {
          appData.resumeUrl = publicData.publicUrl;
        }
      }

      await client.from('applications').insert({
        id: appData.id,
        job_id: appData.jobId,
        job_title: appData.jobTitle,
        full_name: appData.fullName,
        email: appData.email,
        phone: appData.phone,
        city: appData.city,
        experience: appData.experience,
        notice_period: appData.noticePeriod,
        note: appData.note || '',
        resume_url: appData.resumeUrl || '',
        resume_file_name: appData.resumeFileName || rawFile.name,
      });
    } catch (e) {
      console.warn('Supabase application submit error:', e);
    }
  }

  try {
    const emailPayload = {
      _subject: `New Job Application: ${appData.jobTitle} - ${appData.fullName}`,
      _replyto: appData.email,
      role_applied: appData.jobTitle,
      candidate_name: appData.fullName,
      contact_phone: appData.phone,
      candidate_email: appData.email,
      location_city: appData.city || 'N/A',
      experience: appData.experience,
      notice_period: appData.noticePeriod || 'Immediate',
      candidate_notes: appData.note || 'None provided',
      resume_file_name: appData.resumeFileName || 'resume.pdf',
      resume_download_link: appData.resumeUrl || 'Uploaded in Techbizz HR Portal',
      whatsapp_candidate: `https://wa.me/91${appData.phone.replace(/[^0-9]/g, '')}`,
      target_hr_inbox: HR_EMAIL,
    };

    fetch(`https://formsubmit.co/ajax/${HR_EMAIL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(emailPayload),
    }).catch((err) => console.warn('FormSubmit HR notice:', err));

    fetch('https://formspree.io/f/xgvoyyel', {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(emailPayload),
    }).catch((err) => console.warn('Formspree delivery notice:', err));
  } catch (err) {
    console.warn('Email dispatch error:', err);
  }

  submitApplicationLocal(appData);
  return appData;
}

export function getApplications(): JobApplication[] {
  return initApplications();
}

export async function getApplicationsAsync(): Promise<JobApplication[]> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('applications')
        .select('*')
        .order('submitted_at', { ascending: false });

      if (!error && data && data.length > 0) {
        const rows = data as SupabaseApplicationRow[];
        const mapped: JobApplication[] = rows.map((d) => ({
          id: d.id,
          jobId: d.job_id,
          jobTitle: d.job_title,
          fullName: d.full_name,
          email: d.email,
          phone: d.phone,
          city: d.city || '',
          experience: d.experience,
          noticePeriod: d.notice_period || 'Immediate',
          note: d.note,
          resumeUrl: d.resume_url,
          resumeFileName: d.resume_file_name,
          submittedAt: d.submitted_at
            ? new Date(d.submitted_at).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })
            : 'Recent',
        }));
        if (hasBrowserStorage()) {
          window.localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(mapped));
        }
        return mapped;
      }
    } catch (e) {
      console.warn('Supabase getApplications error:', e);
    }
  }
  return getApplications();
}

export async function deleteApplicationAsync(id: string): Promise<boolean> {
  const apps = initApplications().filter((a) => a.id !== id);
  if (hasBrowserStorage()) {
    window.localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(apps));
  }
  const client = getSupabaseClient();
  if (client) {
    try {
      await client.from('applications').delete().eq('id', id);
    } catch (e) {
      console.warn('Supabase delete application error:', e);
    }
  }
  return true;
}

export function getWhatsAppLink(
  jobTitle: string,
  candidateName = '',
  phone = '',
  exp = '',
  extra = ''
): string {
  const text =
    `Hello Techbizz HR, I am applying for the position of *${jobTitle}*.\n\n` +
    `*Candidate Name:* ${candidateName || 'Candidate'}\n` +
    `*Contact Number:* ${phone || 'N/A'}\n` +
    `*Experience:* ${exp || 'N/A'}\n` +
    (extra ? `*Message:* ${extra}\n` : '') +
    `\nI am attaching my resume below. Please review my profile. Thank you!`;
  return `https://wa.me/${HR_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

export function getMailtoLink(
  jobTitle: string,
  candidateName = '',
  phone = '',
  exp = '',
  extra = ''
): string {
  const subject = `Job Application: ${jobTitle} - ${candidateName || 'Candidate'}`;
  const body =
    `Dear Techbizz HR Team,\n\n` +
    `I would like to apply for the position of "${jobTitle}" at Techbizz Integrators Private Limited.\n\n` +
    `My Profile Details:\n` +
    `- Full Name: ${candidateName || ''}\n` +
    `- Contact Phone: ${phone || ''}\n` +
    `- Experience: ${exp || ''}\n` +
    (extra ? `- Note: ${extra}\n` : '') +
    `\nPlease find my resume attached with this email.\n\n` +
    `Warm regards,\n${candidateName || ''}`;
  return `mailto:${HR_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function getHRPasscodeAsync(): Promise<string> {
  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('jobs')
        .select('salary')
        .eq('id', 'system-hr-config')
        .maybeSingle();
      if (!error && data && data.salary) {
        if (hasBrowserStorage()) {
          window.localStorage.setItem(STORAGE_KEY_PASSCODE, data.salary as string);
        }
        return data.salary as string;
      }
    } catch (e) {
      console.warn('Could not fetch cloud passcode from DB:', e);
    }
  }
  if (hasBrowserStorage()) {
    return window.localStorage.getItem(STORAGE_KEY_PASSCODE) || DEFAULT_PASSCODE;
  }
  return DEFAULT_PASSCODE;
}

export async function updateHRPasscodeAsync(newPasscode: string): Promise<PasscodeUpdateResult> {
  if (!newPasscode || newPasscode.trim().length < 4) {
    return { success: false, error: 'Passcode must be at least 4 characters long.' };
  }
  const cleanPasscode = newPasscode.trim();
  if (hasBrowserStorage()) {
    window.localStorage.setItem(STORAGE_KEY_PASSCODE, cleanPasscode);
  }
  const client = getSupabaseClient();
  if (client) {
    try {
      const { error } = await client.from('jobs').upsert(
        {
          id: 'system-hr-config',
          title: '__SYSTEM_CONFIG__',
          department: 'SYSTEM',
          location: 'SYSTEM',
          type: 'SYSTEM',
          min_experience: 0,
          salary: cleanPasscode,
          status: 'closed',
          description: 'System Config Row for HR Credentials',
          requirements: [],
        },
        { onConflict: 'id' }
      );
      if (error) {
        console.warn('DB passcode sync notice:', error.message);
      }
    } catch (e) {
      console.warn('DB passcode sync error:', e);
    }
  }
  return { success: true };
}

export async function verifyPasscodeAsync(enteredPasscode: string): Promise<boolean> {
  if (!enteredPasscode) return false;
  const current = await getHRPasscodeAsync();
  return enteredPasscode.trim() === current;
}

export function exportDataJSON(): string {
  const data = {
    jobs: initJobs(),
    applications: initApplications(),
    exportedAt: new Date().toISOString(),
  };
  return JSON.stringify(data, null, 2);
}

export function importDataJSON(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString) as {
      jobs?: JobOpening[];
      applications?: JobApplication[];
    };
    if (hasBrowserStorage()) {
      if (Array.isArray(data.jobs)) {
        window.localStorage.setItem(STORAGE_KEY_JOBS, JSON.stringify(data.jobs));
      }
      if (Array.isArray(data.applications)) {
        window.localStorage.setItem(STORAGE_KEY_APPS, JSON.stringify(data.applications));
      }
    }
    return true;
  } catch (e) {
    console.error('Import error:', e);
    return false;
  }
}
