'use client';

import Link from 'next/link';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  deleteApplicationAsync,
  deleteJobAsync,
  exportDataJSON,
  getApplications,
  getApplicationsAsync,
  getJobs,
  getJobsAsync,
  getSupabaseClient,
  getSupabaseConfig,
  HR_EMAIL,
  HR_PHONE_DISPLAY,
  importDataJSON,
  saveJobAsync,
  toggleJobStatusAsync,
  updateHRPasscodeAsync,
  verifyPasscodeAsync,
} from '@/lib/career-engine';
import type { JobApplication, JobOpening, JobStatus } from '@/types/career';

type PortalTab = 'post' | 'manage' | 'apps' | 'security' | 'supabase';
type PwaDeviceTab = 'android' | 'ios';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

const STORAGE_KEY_AUTH = 'techbizz_hr_authenticated';
const STORAGE_KEY_LAST_READ = 'techbizz_hr_last_read_app_time';

const JOB_PRESETS = [
  {
    chip: 'Site Engineer',
    title: 'Site Engineer - LED Video Walls',
    dept: 'Site Operations & Engineering',
    desc: 'Lead on-site installation, structural alignment, power distribution, and video processing setup for commercial LED video walls.',
    reqs: 'Hands-on experience in LED video wall cabinet assembly and power distribution\nProficiency with video processors (NovaStar, Colorlight)\nWillingness to travel for field installations',
    exp: 2,
    salary: '₹25,000 - ₹45,000 / month',
  },
  {
    chip: 'AutoCAD Designer',
    title: 'AutoCAD & Structural Designer',
    dept: 'Design & Engineering',
    desc: 'Create detailed 2D/3D fabrication drawings, structural steel load calculations, and mounting layouts for architectural LED screens and billboards.',
    reqs: 'Proficiency in AutoCAD 2D/3D and structural layout design\nUnderstanding of steel truss fabrication and mounting brackets\nDiploma/Degree in Mechanical / Civil Drafting',
    exp: 1,
    salary: '₹25,000 - ₹40,000 / month',
  },
  {
    chip: 'Sales Exec',
    title: 'B2B Corporate Sales Executive',
    dept: 'Sales & Business Development',
    desc: 'Drive institutional and B2B project sales of large-format LED screens, control rooms, and enterprise CCTV solutions.',
    reqs: 'Proven track record in B2B corporate sales, AV or electronic security\nStrong network with interior designers, architects, and procurement heads\nStrong proposal presentation and negotiation skills',
    exp: 2,
    salary: '₹3.5 - 6.0 LPA + Commission',
  },
  {
    chip: 'CCTV Tech',
    title: 'CCTV & Security Technician',
    dept: 'CCTV & Security Systems',
    desc: 'Installation, IP configuration, NVR setup, and structured cabling for enterprise CCTV surveillance networks.',
    reqs: 'Hands-on experience with IP cameras, PTZ cameras, NVRs, and PoE switches\nBasic network configuration (IP addressing, port forwarding)\nWillingness to handle field maintenance',
    exp: 1,
    salary: '₹20,000 - ₹35,000 / month',
  },
];

function playNotificationChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.5);
  } catch {
    // Ignore audio context errors on restricted browsers
  }
}

export function HrPortalClient() {
  const [authenticated, setAuthenticated] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [verifyingLogin, setVerifyingLogin] = useState(false);

  const [activeTab, setActiveTab] = useState<PortalTab>('post');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Jobs & Applications
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [lastReadTime, setLastReadTime] = useState(0);

  // Job Form State
  const [editJobId, setEditJobId] = useState<string>('');
  const [postJobTitle, setPostJobTitle] = useState('');
  const [postJobDept, setPostJobDept] = useState('Site Operations & Engineering');
  const [postJobLocation, setPostJobLocation] = useState('Ghaziabad, UP / Delhi NCR');
  const [postJobType, setPostJobType] = useState('Full-Time');
  const [postJobMinExp, setPostJobMinExp] = useState(2);
  const [postJobSalary, setPostJobSalary] = useState('');
  const [postJobStatus, setPostJobStatus] = useState<JobStatus>('active');
  const [postJobDesc, setPostJobDesc] = useState('');
  const [postJobReqs, setPostJobReqs] = useState('');
  const [publishingJob, setPublishingJob] = useState(false);
  const [postSuccessTitle, setPostSuccessTitle] = useState<string | null>(null);

  // Security / PIN form
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [showNewPin, setShowNewPin] = useState(false);
  const [savingPin, setSavingPin] = useState(false);
  const [pinAlert, setPinAlert] = useState<{
    type: 'success' | 'danger' | 'warning';
    message: string;
  } | null>(null);

  // PWA State
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [appInstalled, setAppInstalled] = useState(false);
  const [pwaModalOpen, setPwaModalOpen] = useState(false);
  const [pwaDeviceTab, setPwaDeviceTab] = useState<PwaDeviceTab>('android');

  const importInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((message: string) => {
    setToastMsg(message);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === message ? null : prev));
    }, 3500);
  }, []);

  const loadJobs = useCallback(async () => {
    try {
      const data = await getJobsAsync();
      setJobs(data);
    } catch {
      setJobs(getJobs());
    }
  }, []);

  const loadApplications = useCallback(async (markRead = false) => {
    let data: JobApplication[] = [];
    try {
      data = await getApplicationsAsync();
    } catch {
      data = getApplications();
    }

    if (markRead && typeof window !== 'undefined') {
      const now = Date.now();
      window.localStorage.setItem(STORAGE_KEY_LAST_READ, now.toString());
      setLastReadTime(now);
    }
    setApplications(data);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isAuth = window.sessionStorage.getItem(STORAGE_KEY_AUTH) === 'true';
    setAuthenticated(isAuth);
    const storedRead = parseInt(window.localStorage.getItem(STORAGE_KEY_LAST_READ) || '0', 10);
    setLastReadTime(storedRead);

    if (/iPad|iPhone|iPod/.test(navigator.userAgent)) {
      setPwaDeviceTab('ios');
    }

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch((err) => {
        console.log('SW registration note:', err);
      });
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleInstalled = () => {
      setDeferredPrompt(null);
      setAppInstalled(true);
      showToast('Techbizz HR App installed on your phone successfully!');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleInstalled);
    };
  }, [showToast]);

  useEffect(() => {
    if (!authenticated) return;
    loadJobs();
    loadApplications(false);

    const client = getSupabaseClient();
    if (!client) return;

    const channel = client
      .channel('realtime_applications_stream')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'applications' },
        (payload) => {
          const newRow = payload.new as { full_name?: string; job_title?: string };
          playNotificationChime();
          showToast(
            `New Application Received: ${newRow.full_name || 'Candidate'} for ${
              newRow.job_title || 'Open Role'
            }!`
          );
          loadApplications(false);
        }
      )
      .subscribe();

    return () => {
      client.removeChannel(channel);
    };
  }, [authenticated, loadApplications, loadJobs, showToast]);

  const enrichedApplications = useMemo(() => {
    return applications.map((app) => {
      let appTime = 0;
      if (app.submittedAt) {
        appTime = new Date(app.submittedAt).getTime() || 0;
      }
      if (!appTime && app.id && app.id.startsWith('app-')) {
        appTime = parseInt(app.id.replace('app-', ''), 10) || 0;
      }
      return {
        ...app,
        isNew: appTime > lastReadTime,
      };
    });
  }, [applications, lastReadTime]);

  const newAppsCount = useMemo(
    () => enrichedApplications.filter((a) => a.isNew).length,
    [enrichedApplications]
  );

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setVerifyingLogin(true);
    setLoginError(false);
    const valid = await verifyPasscodeAsync(passcodeInput);
    setVerifyingLogin(false);

    if (valid) {
      window.sessionStorage.setItem(STORAGE_KEY_AUTH, 'true');
      setAuthenticated(true);
      showToast('Welcome to Techbizz HR Workspace!');
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem(STORAGE_KEY_AUTH);
    setAuthenticated(false);
    setPasscodeInput('');
    setLoginError(false);
  };

  const resetJobForm = () => {
    setEditJobId('');
    setPostJobTitle('');
    setPostJobDept('Site Operations & Engineering');
    setPostJobLocation('Ghaziabad, UP / Delhi NCR');
    setPostJobType('Full-Time');
    setPostJobMinExp(2);
    setPostJobSalary('');
    setPostJobStatus('active');
    setPostJobDesc('');
    setPostJobReqs('');
    setPostSuccessTitle(null);
  };

  const applyPreset = (preset: (typeof JOB_PRESETS)[number]) => {
    setPostJobTitle(preset.title);
    setPostJobDept(preset.dept);
    setPostJobDesc(preset.desc);
    setPostJobReqs(preset.reqs);
    setPostJobMinExp(preset.exp);
    setPostJobSalary(preset.salary);
  };

  const handlePublishJob = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPublishingJob(true);
    setPostSuccessTitle(null);

    const requirements = postJobReqs
      .split('\n')
      .map((r) => r.trim())
      .filter((r) => r.length > 0);

    const saved = await saveJobAsync({
      id: editJobId || undefined,
      title: postJobTitle.trim(),
      department: postJobDept,
      location: postJobLocation.trim(),
      type: postJobType,
      minExperience: postJobMinExp,
      salary: postJobSalary.trim(),
      status: postJobStatus,
      description: postJobDesc.trim(),
      requirements,
    });

    setPublishingJob(false);
    setPostSuccessTitle(saved.title);
    showToast(`Opening "${saved.title}" saved successfully!`);
    resetJobForm();
    setPostSuccessTitle(saved.title);
    await loadJobs();
  };

  const handleEditJob = (job: JobOpening) => {
    setEditJobId(job.id);
    setPostJobTitle(job.title);
    setPostJobDept(job.department);
    setPostJobLocation(job.location);
    setPostJobType(job.type);
    setPostJobMinExp(job.minExperience || 0);
    setPostJobSalary(job.salary);
    setPostJobStatus(job.status);
    setPostJobDesc(job.description);
    setPostJobReqs(Array.isArray(job.requirements) ? job.requirements.join('\n') : '');
    setPostSuccessTitle(null);
    setActiveTab('post');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleStatus = async (id: string) => {
    await toggleJobStatusAsync(id);
    await loadJobs();
    showToast('Opening status updated successfully!');
  };

  const handleDeleteJob = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this opening?')) return;
    await deleteJobAsync(id);
    await loadJobs();
    showToast('Opening deleted successfully.');
  };

  const handleDeleteApp = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this candidate application?')) return;
    await deleteApplicationAsync(id);
    await loadApplications(false);
    showToast('Candidate application removed.');
  };

  const handleChangePin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPinAlert(null);

    const isCurrentValid = await verifyPasscodeAsync(currentPin.trim());
    if (!isCurrentValid) {
      setPinAlert({ type: 'danger', message: 'Current passcode is incorrect.' });
      return;
    }

    if (newPin.trim().length < 4) {
      setPinAlert({
        type: 'warning',
        message: 'New passcode must be at least 4 characters long.',
      });
      return;
    }

    if (newPin.trim() !== confirmPin.trim()) {
      setPinAlert({ type: 'warning', message: 'New passcodes do not match.' });
      return;
    }

    setSavingPin(true);
    const res = await updateHRPasscodeAsync(newPin.trim());
    setSavingPin(false);

    if (res.success) {
      setPinAlert({
        type: 'success',
        message:
          'Passcode Updated Successfully! You can now use your new passcode on all devices.',
      });
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
      showToast('HR Passcode updated and synced to cloud!');
    } else {
      setPinAlert({
        type: 'danger',
        message: res.error || 'Failed to update passcode.',
      });
    }
  };

  const handleExportBackup = () => {
    const json = exportDataJSON();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `techbizz_hr_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup downloaded successfully!');
  };

  const handleImportBackup = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (e) => {
      const ok = importDataJSON((e.target?.result as string) || '');
      if (ok) {
        showToast('Data imported successfully!');
        await loadJobs();
        await loadApplications(false);
      } else {
        window.alert('Failed to import backup file. Invalid format.');
      }
    };
    reader.readAsText(file);
  };

  const handleTriggerNativeInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      showToast('Installing Techbizz HR App to home screen...');
    }
    setDeferredPrompt(null);
    setPwaModalOpen(false);
  };

  const handleAddToPhoneClick = async () => {
    if (deferredPrompt) {
      await handleTriggerNativeInstall();
      return;
    }
    setPwaModalOpen(true);
  };

  const handleCopyPortalLink = () => {
    const url = window.location.href;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => showToast('HR Portal link copied to clipboard!'))
        .catch(() => showToast('Copy failed — copy URL from address bar.'));
    }
  };

  const supabaseUrl = getSupabaseConfig().url;

  return (
    <>
      {/* Toast Notification Pill */}
      {toastMsg && (
        <div
          id="toastNotification"
          className="alert alert-success text-white"
          style={{ background: '#059669', border: 'none' }}
        >
          <i className="bi bi-check-circle-fill me-2" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Lock Screen */}
      {!authenticated && (
        <div id="lockScreenOverlay">
          <div className="login-box-clean">
            <img
              src="/assets/img/logo techbizz.png"
              alt="Techbizz Integrators"
              style={{ maxHeight: '52px' }}
              className="mb-4"
            />
            <h4 className="fw-bold text-dark mb-2">Techbizz HR Portal</h4>
            <p className="text-muted small mb-4">
              Enter authorized HR Passcode to manage jobs and review candidate resumes.
            </p>

            <form onSubmit={handleLogin}>
              <div className="mb-3 text-start">
                <label htmlFor="hrPasscodeInput" className="form-label-clean">
                  HR Passcode
                </label>
                <div className="input-group">
                  <span
                    className="input-group-text"
                    style={{
                      background: '#f8fafc',
                      borderColor: '#cbd5e1',
                      color: '#0284c7',
                    }}
                  >
                    <i className="bi bi-shield-lock-fill" />
                  </span>
                  <input
                    type={showLoginPass ? 'text' : 'password'}
                    className={`form-control form-control-clean${
                      loginError ? ' is-invalid' : ''
                    }`}
                    id="hrPasscodeInput"
                    placeholder="Enter PIN (e.g. Techbizz@2026)"
                    value={passcodeInput}
                    onChange={(e) => setPasscodeInput(e.target.value)}
                    required
                    autoFocus
                  />
                  <button
                    className="btn btn-outline-secondary"
                    type="button"
                    onClick={() => setShowLoginPass((prev) => !prev)}
                    style={{
                      borderColor: '#cbd5e1',
                      background: '#f8fafc',
                      color: '#64748b',
                    }}
                  >
                    <i className={`bi ${showLoginPass ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                </div>
                {loginError && (
                  <div className="text-danger small mt-2">
                    <i className="bi bi-exclamation-circle me-1" /> Incorrect passcode. Try again
                    or check with Admin.
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-portal-primary w-100 py-3"
                disabled={verifyingLogin}
              >
                {verifyingLogin ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" /> Verifying...
                  </>
                ) : (
                  <>
                    Unlock HR Workspace <i className="bi bi-unlock-fill ms-1" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 pt-3 border-top border-light-subtle d-flex justify-content-between align-items-center">
              <Link href="/career" className="text-muted small text-decoration-none">
                <i className="bi bi-arrow-left me-1" /> Public Careers
              </Link>
              <span className="text-muted small">
                <i className="bi bi-shield-check text-success me-1" /> Cloud Secured
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Main HR Header */}
      <header className="hr-header-clean sticky-top">
        <div className="container-fluid d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div className="d-flex align-items-center gap-3">
            <Link href="/">
              <img
                src="/assets/img/logo techbizz.png"
                alt="Techbizz Integrators"
                style={{ maxHeight: '42px' }}
              />
            </Link>
            <span className="portal-brand-badge d-none d-sm-inline-flex">
              <i className="bi bi-briefcase-fill" /> HR Workspace
            </span>
            <span
              className="badge rounded-pill px-3 py-2"
              style={{
                background: '#ecfdf5',
                color: '#065f46',
                border: '1px solid #a7f3d0',
                fontSize: '0.78rem',
              }}
            >
              <i className="bi bi-cloud-check-fill me-1 text-success" /> Cloud Synced
            </span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-light border position-relative rounded-pill px-3"
              onClick={() => {
                setActiveTab('apps');
                loadApplications(true);
              }}
              title="Candidate Notifications"
            >
              <i className="bi bi-bell-fill text-warning me-1" />
              <span className="d-none d-sm-inline">Alerts</span>
              {newAppsCount > 0 && (
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: '0.72rem' }}
                >
                  {newAppsCount}
                </span>
              )}
            </button>

            <Link
              href="/career"
              target="_blank"
              className="btn btn-sm btn-portal-outline"
              title="View Live Public Career Page"
            >
              <i className="bi bi-box-arrow-up-right me-1" />
              <span className="d-none d-md-inline">Live Website</span>
            </Link>

            <button
              type="button"
              className="btn btn-sm btn-portal-outline"
              onClick={() => {
                setActiveTab('security');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              title="Change Your Passcode"
            >
              <i className="bi bi-key-fill text-warning me-1" />
              <span className="d-none d-sm-inline">Change PIN</span>
            </button>

            <button
              type="button"
              className="btn btn-sm btn-outline-danger rounded-pill px-3"
              onClick={handleLogout}
              title="Lock / Logout"
            >
              <i className="bi bi-lock-fill" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Dashboard Container */}
      <main className="container-fluid py-4 px-3 px-lg-5">
        {newAppsCount > 0 && (
          <div
            className="alert alert-primary d-flex flex-wrap justify-content-between align-items-center p-3 mb-4 rounded-3 shadow-sm"
            style={{
              background: '#e0f2fe',
              border: '1px solid #bae6fd',
              color: '#0369a1',
            }}
          >
            <div className="d-flex align-items-center gap-3">
              <span
                className="p-2 rounded-circle bg-white text-primary shadow-sm d-inline-flex align-items-center justify-content-center"
                style={{ width: '42px', height: '42px' }}
              >
                <i className="bi bi-bell-fill fs-5 text-warning" />
              </span>
              <div>
                <strong className="d-block text-dark fs-6">
                  {newAppsCount} New Job Application(s) Received!
                </strong>
                <span className="small text-secondary">
                  New resumes arrived in Supabase and were dispatched to HR Email ({HR_EMAIL}).
                </span>
              </div>
            </div>
            <div className="d-flex gap-2 mt-2 mt-sm-0">
              <button
                type="button"
                className="btn btn-sm btn-primary rounded-pill px-3 fw-semibold"
                onClick={() => {
                  setActiveTab('apps');
                  loadApplications(true);
                }}
              >
                <i className="bi bi-eye-fill me-1" /> Review Applications
              </button>
              <button
                type="button"
                className="btn btn-sm btn-outline-secondary rounded-pill px-2"
                onClick={() => loadApplications(true)}
                title="Mark all as read"
              >
                <i className="bi bi-check2" /> Mark Read
              </button>
            </div>
          </div>
        )}

        {/* Phone Shortcut Banner */}
        <div className="phone-shortcut-banner">
          <div className="d-flex align-items-center gap-2">
            <i className="bi bi-phone-fill text-success fs-5" />
            <div>
              <strong className="text-dark small d-block">
                Add HR Portal to Your Phone Screen:
              </strong>
              <span className="text-muted small">
                Open this portal with 1 tap like an app from your home screen without typing the
                URL.
              </span>
            </div>
          </div>
          <div>
            <button
              type="button"
              className={`btn btn-sm ${
                deferredPrompt ? 'btn-primary' : 'btn-success'
              } rounded-pill px-3 fw-semibold`}
              onClick={handleAddToPhoneClick}
              disabled={appInstalled}
            >
              {appInstalled ? (
                <>
                  <i className="bi bi-check-circle me-1" /> Installed on Phone
                </>
              ) : deferredPrompt ? (
                <>
                  <i className="bi bi-download me-1" /> Install App Now
                </>
              ) : (
                <>
                  <i className="bi bi-phone me-1" /> Add to Phone Screen
                </>
              )}
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <ul className="nav nav-pills mb-4" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link${activeTab === 'post' ? ' active' : ''}`}
              onClick={() => setActiveTab('post')}
            >
              <i className="bi bi-plus-circle-fill text-primary" /> Post New Opening
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link${activeTab === 'manage' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('manage');
                loadJobs();
              }}
            >
              <i className="bi bi-briefcase-fill text-info" /> Manage Openings ({jobs.length})
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link${activeTab === 'apps' ? ' active' : ''}`}
              onClick={() => {
                setActiveTab('apps');
                loadApplications(true);
              }}
            >
              <i className="bi bi-file-earmark-person-fill text-success" /> Candidate Resumes (
              {applications.length})
              {newAppsCount > 0 && (
                <span
                  className="badge rounded-pill bg-danger ms-1"
                  style={{ fontSize: '0.72rem' }}
                >
                  {newAppsCount} NEW
                </span>
              )}
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link${activeTab === 'security' ? ' active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <i className="bi bi-key-fill text-warning" /> Security &amp; PIN
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              type="button"
              className={`nav-link${activeTab === 'supabase' ? ' active' : ''}`}
              onClick={() => setActiveTab('supabase')}
            >
              <i className="bi bi-cloud-arrow-up-fill text-secondary" /> Cloud Sync
            </button>
          </li>
        </ul>

        {/* TAB 1: Post / Edit Job */}
        {activeTab === 'post' && (
          <div className="row">
            <div className="col-lg-8">
              <div className="portal-card-clean">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h4 className="fw-bold text-dark mb-1">
                      {editJobId ? `Editing: ${postJobTitle}` : 'Create New Job Opening'}
                    </h4>
                    <p className="text-muted small mb-0">
                      Fill in the details. Once published, it goes live on the website immediately.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary rounded-pill"
                    onClick={resetJobForm}
                  >
                    <i className="bi bi-arrow-counterclockwise me-1" /> Reset
                  </button>
                </div>

                <form onSubmit={handlePublishJob}>
                  <div className="row g-3">
                    <div className="col-12 col-md-7">
                      <label htmlFor="postJobTitle" className="form-label-clean">
                        Job Title *
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-clean"
                        id="postJobTitle"
                        placeholder="e.g. Site Engineer - LED Video Walls"
                        value={postJobTitle}
                        onChange={(e) => setPostJobTitle(e.target.value)}
                        required
                      />
                      <div className="preset-chips-wrap">
                        {JOB_PRESETS.map((preset) => (
                          <span
                            key={preset.chip}
                            className="preset-chip"
                            onClick={() => applyPreset(preset)}
                          >
                            {preset.chip}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-12 col-md-5">
                      <label htmlFor="postJobDept" className="form-label-clean">
                        Department / Category *
                      </label>
                      <select
                        className="form-select form-select-clean"
                        id="postJobDept"
                        value={postJobDept}
                        onChange={(e) => setPostJobDept(e.target.value)}
                        required
                      >
                        <option value="Site Operations & Engineering">
                          Site Operations &amp; Engineering
                        </option>
                        <option value="Design & Engineering">
                          Design &amp; Engineering (AutoCAD)
                        </option>
                        <option value="Sales & Business Development">
                          Sales &amp; Business Development
                        </option>
                        <option value="CCTV & Security Systems">CCTV &amp; Security Systems</option>
                        <option value="AV & Technical Support">AV &amp; Technical Support</option>
                      </select>
                    </div>

                    <div className="col-12 col-md-4">
                      <label htmlFor="postJobLocation" className="form-label-clean">
                        Location *
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-clean"
                        id="postJobLocation"
                        value={postJobLocation}
                        onChange={(e) => setPostJobLocation(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-12 col-md-4">
                      <label htmlFor="postJobType" className="form-label-clean">
                        Work Type *
                      </label>
                      <select
                        className="form-select form-select-clean"
                        id="postJobType"
                        value={postJobType}
                        onChange={(e) => setPostJobType(e.target.value)}
                        required
                      >
                        <option value="Full-Time">Full-Time</option>
                        <option value="Part-Time">Part-Time</option>
                        <option value="Contract / Project-based">Contract / Project-based</option>
                      </select>
                    </div>

                    <div className="col-12 col-md-4">
                      <label htmlFor="postJobMinExp" className="form-label-clean">
                        Min Experience (Yrs) *
                      </label>
                      <select
                        className="form-select form-select-clean"
                        id="postJobMinExp"
                        value={postJobMinExp}
                        onChange={(e) => setPostJobMinExp(parseInt(e.target.value, 10))}
                        required
                      >
                        <option value={0}>Fresher (0 - 1 Year)</option>
                        <option value={1}>1 Year</option>
                        <option value={2}>2 Years</option>
                        <option value={3}>3 Years</option>
                        <option value={4}>4 Years</option>
                        <option value={5}>5+ Years (Senior / Lead)</option>
                      </select>
                      <div className="preset-chips-wrap">
                        {[
                          { label: 'Fresher', val: 0 },
                          { label: '1 Yr', val: 1 },
                          { label: '2 Yrs', val: 2 },
                          { label: '3 Yrs', val: 3 },
                          { label: '5+ Yrs', val: 5 },
                        ].map((item) => (
                          <span
                            key={item.label}
                            className="preset-chip"
                            onClick={() => setPostJobMinExp(item.val)}
                          >
                            {item.label}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="postJobSalary" className="form-label-clean">
                        Salary / Compensation *
                      </label>
                      <input
                        type="text"
                        className="form-control form-control-clean"
                        id="postJobSalary"
                        placeholder="e.g. ₹25,000 - ₹45,000 / month"
                        value={postJobSalary}
                        onChange={(e) => setPostJobSalary(e.target.value)}
                        required
                      />
                      <div className="preset-chips-wrap">
                        {[
                          { label: '₹20k-35k/mo', val: '₹20,000 - ₹35,000 / month' },
                          { label: '₹25k-45k/mo', val: '₹25,000 - ₹45,000 / month' },
                          { label: '₹3.5-6 LPA', val: '₹3.5 - 6.0 LPA + Commission' },
                          { label: 'Negotiable', val: 'Competitive / Negotiable' },
                        ].map((item) => (
                          <span
                            key={item.label}
                            className="preset-chip"
                            onClick={() => setPostJobSalary(item.val)}
                          >
                            {item.label}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="postJobStatus" className="form-label-clean">
                        Publishing Status *
                      </label>
                      <select
                        className="form-select form-select-clean"
                        id="postJobStatus"
                        value={postJobStatus}
                        onChange={(e) => setPostJobStatus(e.target.value as JobStatus)}
                      >
                        <option value="active">Active (Live on Website immediately)</option>
                        <option value="closed">Draft / Closed (Hidden from Public)</option>
                      </select>
                    </div>

                    <div className="col-12">
                      <label htmlFor="postJobDesc" className="form-label-clean">
                        Role Overview / Summary *
                      </label>
                      <textarea
                        className="form-control form-control-clean"
                        id="postJobDesc"
                        rows={3}
                        placeholder="Briefly describe responsibilities and day-to-day duties..."
                        value={postJobDesc}
                        onChange={(e) => setPostJobDesc(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label htmlFor="postJobReqs" className="form-label-clean">
                        Key Requirements / Skills (One per line) *
                      </label>
                      <textarea
                        className="form-control form-control-clean"
                        id="postJobReqs"
                        rows={4}
                        placeholder={
                          'Hands-on experience in LED video wall cabinet assembly\nProficiency with NovaStar / Colorlight video processors\nWillingness to travel for field installations'
                        }
                        value={postJobReqs}
                        onChange={(e) => setPostJobReqs(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {postSuccessTitle && (
                    <div className="alert alert-success mt-3">
                      <strong>
                        <i className="bi bi-check-circle-fill me-1" /> Success!
                      </strong>{' '}
                      Opening <em>{postSuccessTitle}</em> is now live on{' '}
                      <Link href="/career">/career</Link>
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-top border-light-subtle d-flex flex-wrap gap-2">
                    <button
                      type="submit"
                      className="btn btn-portal-primary px-4 fw-semibold"
                      disabled={publishingJob}
                    >
                      {publishingJob ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" /> Publishing...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-cloud-arrow-up-fill me-1" />
                          {editJobId ? 'Update Opening' : 'Publish Opening to Website'}
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      className="btn btn-portal-outline px-3"
                      onClick={resetJobForm}
                    >
                      Clear Form
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="portal-card-clean">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-whatsapp text-success me-2" /> HR Direct Routing
                </h5>
                <p className="text-muted small mb-3">
                  Candidates submitting applications receive direct buttons to contact your
                  official HR credentials:
                </p>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ background: '#f0fdf4', border: '1px solid #bbf7d0' }}
                >
                  <span className="text-muted small d-block">HR Official WhatsApp:</span>
                  <strong className="text-dark fs-6">
                    <i className="bi bi-whatsapp text-success me-1" /> {HR_PHONE_DISPLAY}
                  </strong>
                </div>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ background: '#f0f9ff', border: '1px solid #bae6fd' }}
                >
                  <span className="text-muted small d-block">HR Official Email:</span>
                  <strong className="text-dark fs-6">
                    <i className="bi bi-envelope text-primary me-1" /> {HR_EMAIL}
                  </strong>
                </div>

                <div
                  className="p-3 rounded-3"
                  style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                >
                  <span className="text-muted small d-block">Resume Cloud Storage:</span>
                  <strong className="text-dark fs-6">
                    <i className="bi bi-shield-check text-success me-1" /> Supabase Bucket
                    (resumes)
                  </strong>
                </div>
              </div>

              <div className="portal-card-clean">
                <h5 className="fw-bold text-dark mb-2">
                  <i className="bi bi-lightbulb-fill text-warning me-2" /> Mobile Tips for HR
                </h5>
                <ul className="text-muted small ps-3 mb-0" style={{ lineHeight: 1.8 }}>
                  <li>
                    <strong>Mobile Easy Entry:</strong> Tap on the preset chips above (e.g.{' '}
                    <em>2 Yrs</em> or <em>₹25k-45k</em>) to fill fields instantly without typing on
                    phone keyboards.
                  </li>
                  <li>
                    <strong>1-Tap Chat:</strong> Under <em>Candidate Resumes</em>, tap the green
                    WhatsApp icon to directly chat with the applicant.
                  </li>
                  <li>
                    <strong>Instant Toggling:</strong> You can pause or reopen any job anytime
                    under <em>Manage Openings</em>.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Manage Openings */}
        {activeTab === 'manage' && (
          <div className="portal-card-clean">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
              <div>
                <h4 className="fw-bold text-dark mb-1">Active &amp; Closed Openings</h4>
                <p className="text-muted small mb-0">
                  Toggle active status anytime to show or hide roles on the live website.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-portal-primary px-3"
                onClick={() => {
                  resetJobForm();
                  setActiveTab('post');
                }}
              >
                <i className="bi bi-plus-lg me-1" /> Post New Opening
              </button>
            </div>

            <div className="table-container-clean table-desktop-view">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Job Title</th>
                    <th>Department</th>
                    <th>Location</th>
                    <th>Min Exp</th>
                    <th>Salary</th>
                    <th>Status</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-4 text-muted">
                        No openings found. Post one using the form above!
                      </td>
                    </tr>
                  ) : (
                    jobs.map((job) => {
                      const isActive = job.status === 'active';
                      return (
                        <tr key={job.id}>
                          <td>
                            <strong className="text-dark">{job.title}</strong>
                            <div className="text-muted small">
                              ID: {job.id} &bull; {job.date || 'Recent'}
                            </div>
                          </td>
                          <td>
                            <span
                              className="badge"
                              style={{ background: '#e0f2fe', color: '#0369a1' }}
                            >
                              {job.department}
                            </span>
                          </td>
                          <td>
                            <span className="text-secondary">{job.location}</span>
                          </td>
                          <td>
                            <span
                              className="badge"
                              style={{ background: '#fef3c7', color: '#92400e' }}
                            >
                              {job.minExperience || 0} Yrs
                            </span>
                          </td>
                          <td>
                            <span className="text-dark fw-semibold">{job.salary}</span>
                          </td>
                          <td>
                            <span
                              className={`badge ${
                                isActive ? 'bg-success' : 'bg-secondary'
                              } rounded-pill px-3 py-1`}
                            >
                              {isActive ? 'Active (Live)' : 'Closed'}
                            </span>
                          </td>
                          <td className="text-end">
                            <button
                              type="button"
                              className={`btn btn-sm ${
                                isActive
                                  ? 'btn-outline-warning text-dark'
                                  : 'btn-outline-success'
                              } rounded-pill me-1`}
                              onClick={() => handleToggleStatus(job.id)}
                            >
                              <i
                                className={`bi ${
                                  isActive ? 'bi-pause-circle' : 'bi-play-circle'
                                }`}
                              />{' '}
                              {isActive ? 'Close' : 'Open'}
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-primary rounded-pill me-1"
                              onClick={() => handleEditJob(job)}
                            >
                              <i className="bi bi-pencil" /> Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger rounded-pill"
                              onClick={() => handleDeleteJob(job.id)}
                            >
                              <i className="bi bi-trash" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="cards-mobile-view">
              {jobs.length === 0 ? (
                <div className="text-center py-4 text-muted">No openings found.</div>
              ) : (
                jobs.map((job) => {
                  const isActive = job.status === 'active';
                  return (
                    <div className="candidate-card-mobile" key={`mob-${job.id}`}>
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <strong className="text-dark fs-6">{job.title}</strong>
                          <span
                            className="badge d-block mt-1 text-start"
                            style={{
                              background: '#e0f2fe',
                              color: '#0369a1',
                              maxWidth: 'fit-content',
                            }}
                          >
                            {job.department}
                          </span>
                        </div>
                        <span
                          className={`badge ${
                            isActive ? 'bg-success' : 'bg-secondary'
                          } rounded-pill px-2 py-1 small`}
                        >
                          {isActive ? 'Live' : 'Closed'}
                        </span>
                      </div>
                      <div className="text-muted small my-2">
                        <div>
                          <i className="bi bi-geo-alt text-primary me-1" /> {job.location}
                        </div>
                        <div>
                          <i className="bi bi-briefcase text-warning me-1" /> Min Exp:{' '}
                          {job.minExperience || 0} Yrs &bull; Salary: {job.salary}
                        </div>
                      </div>
                      <div className="candidate-action-buttons">
                        <button
                          type="button"
                          className={`btn btn-sm ${
                            isActive ? 'btn-outline-warning text-dark' : 'btn-outline-success'
                          } rounded-pill flex-grow-1`}
                          onClick={() => handleToggleStatus(job.id)}
                        >
                          <i
                            className={`bi ${
                              isActive ? 'bi-pause-circle' : 'bi-play-circle'
                            } me-1`}
                          />
                          {isActive ? 'Close' : 'Activate'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-primary rounded-pill flex-grow-1"
                          onClick={() => handleEditJob(job)}
                        >
                          <i className="bi bi-pencil me-1" /> Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger rounded-pill"
                          onClick={() => handleDeleteJob(job.id)}
                        >
                          <i className="bi bi-trash" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 3: Candidate Applications */}
        {activeTab === 'apps' && (
          <div className="portal-card-clean">
            <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
              <div>
                <h4 className="fw-bold text-dark mb-1">Received Applications &amp; Resumes</h4>
                <p className="text-muted small mb-0">
                  Review profiles, download resumes, or contact applicants directly via WhatsApp,
                  Call, or Email.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-portal-outline px-3"
                onClick={() => loadApplications(false)}
              >
                <i className="bi bi-arrow-clockwise me-1" /> Refresh Applications
              </button>
            </div>

            <div className="table-container-clean table-desktop-view">
              <table className="table align-middle">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Candidate Name</th>
                    <th>Applied Role</th>
                    <th>Experience</th>
                    <th>Contact Details</th>
                    <th>Resume</th>
                    <th className="text-end">Direct Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {enrichedApplications.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-4 text-muted">
                        No candidate applications received yet.
                      </td>
                    </tr>
                  ) : (
                    enrichedApplications.map((app) => {
                      const waLink = `https://wa.me/91${app.phone.replace(
                        /[^0-9]/g,
                        ''
                      )}?text=Hello%20${encodeURIComponent(
                        app.fullName
                      )},%20Techbizz%20HR%20received%20your%20application%20for%20${encodeURIComponent(
                        app.jobTitle
                      )}.`;

                      return (
                        <tr key={app.id}>
                          <td>
                            <span className="text-muted small">
                              {app.submittedAt || 'Recent'}
                            </span>
                            {app.isNew && (
                              <span
                                className="badge bg-danger rounded-pill px-2 py-0 ms-1 small"
                                style={{ fontSize: '0.65rem' }}
                              >
                                NEW
                              </span>
                            )}
                          </td>
                          <td>
                            <strong className="text-dark">{app.fullName}</strong>
                            <div className="text-muted small">
                              {app.city || 'Delhi NCR'} &bull; Notice:{' '}
                              {app.noticePeriod || 'Immediate'}
                            </div>
                          </td>
                          <td>
                            <span
                              className="badge"
                              style={{ background: '#e0f2fe', color: '#0369a1' }}
                            >
                              {app.jobTitle}
                            </span>
                          </td>
                          <td>
                            <span
                              className="badge"
                              style={{ background: '#fef3c7', color: '#92400e' }}
                            >
                              {app.experience}
                            </span>
                          </td>
                          <td>
                            <div className="text-dark">
                              <i className="bi bi-telephone text-success me-1" /> {app.phone}
                            </div>
                            <div className="text-muted small">
                              <i className="bi bi-envelope text-primary me-1" /> {app.email}
                            </div>
                          </td>
                          <td>
                            {app.resumeUrl ? (
                              <a
                                href={app.resumeUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn btn-sm btn-outline-primary rounded-pill px-3"
                              >
                                <i className="bi bi-download me-1" /> Resume
                              </a>
                            ) : app.resumeDataUrl ? (
                              <a
                                href={app.resumeDataUrl}
                                download={app.resumeFileName || 'resume.pdf'}
                                className="btn btn-sm btn-outline-primary rounded-pill px-3"
                              >
                                <i className="bi bi-download me-1" /> Resume
                              </a>
                            ) : (
                              <span className="badge bg-secondary">No File</span>
                            )}
                          </td>
                          <td className="text-end">
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-success rounded-circle me-1"
                              title="Chat on WhatsApp"
                            >
                              <i className="bi bi-whatsapp" />
                            </a>
                            <a
                              href={`tel:${app.phone}`}
                              className="btn btn-sm btn-outline-secondary rounded-circle me-1"
                              title="Call"
                            >
                              <i className="bi bi-telephone" />
                            </a>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger rounded-circle"
                              onClick={() => handleDeleteApp(app.id)}
                              title="Delete"
                            >
                              <i className="bi bi-trash" />
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            <div className="cards-mobile-view">
              {enrichedApplications.length === 0 ? (
                <div className="text-center py-4 text-muted">
                  No candidate applications received yet.
                </div>
              ) : (
                enrichedApplications.map((app) => {
                  const waLink = `https://wa.me/91${app.phone.replace(
                    /[^0-9]/g,
                    ''
                  )}?text=Hello%20${encodeURIComponent(
                    app.fullName
                  )},%20Techbizz%20HR%20received%20your%20application%20for%20${encodeURIComponent(
                    app.jobTitle
                  )}.`;

                  return (
                    <div
                      className={`candidate-card-mobile${app.isNew ? ' border-primary' : ''}`}
                      key={`mob-app-${app.id}`}
                    >
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div>
                          <div className="d-flex align-items-center gap-2">
                            <strong className="text-dark fs-6">{app.fullName}</strong>
                            {app.isNew && (
                              <span
                                className="badge bg-danger rounded-pill px-2 py-0 small"
                                style={{ fontSize: '0.65rem' }}
                              >
                                NEW
                              </span>
                            )}
                          </div>
                          <span
                            className="badge d-block mt-1 text-start"
                            style={{
                              background: '#e0f2fe',
                              color: '#0369a1',
                              maxWidth: 'fit-content',
                            }}
                          >
                            {app.jobTitle}
                          </span>
                        </div>
                        <span
                          className="badge rounded-pill px-2 py-1 small"
                          style={{ background: '#fef3c7', color: '#92400e' }}
                        >
                          {app.experience}
                        </span>
                      </div>

                      <div className="text-muted small my-2">
                        <div>
                          <i className="bi bi-telephone text-success me-1" /> {app.phone} &bull;{' '}
                          <i className="bi bi-geo-alt text-primary me-1" /> {app.city || 'N/A'}
                        </div>
                        <div>
                          <i className="bi bi-envelope text-primary me-1" /> {app.email}
                        </div>
                        <div>
                          <i className="bi bi-clock text-muted me-1" /> Notice:{' '}
                          {app.noticePeriod || 'Immediate'} &bull; {app.submittedAt || 'Recent'}
                        </div>
                        {app.note && (
                          <div className="mt-1 text-dark fst-italic">&ldquo;{app.note}&rdquo;</div>
                        )}
                      </div>

                      <div className="candidate-action-buttons">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-success rounded-pill flex-grow-1"
                        >
                          <i className="bi bi-whatsapp me-1" /> WhatsApp
                        </a>
                        <a
                          href={`tel:${app.phone}`}
                          className="btn btn-sm btn-outline-secondary rounded-pill flex-grow-1"
                        >
                          <i className="bi bi-telephone me-1" /> Call
                        </a>
                        {app.resumeUrl ? (
                          <a
                            href={app.resumeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm btn-outline-primary rounded-pill flex-grow-1"
                          >
                            <i className="bi bi-download me-1" /> Resume
                          </a>
                        ) : app.resumeDataUrl ? (
                          <a
                            href={app.resumeDataUrl}
                            download={app.resumeFileName || 'resume.pdf'}
                            className="btn btn-sm btn-outline-primary rounded-pill flex-grow-1"
                          >
                            <i className="bi bi-download me-1" /> Resume
                          </a>
                        ) : (
                          <span className="badge bg-secondary flex-grow-1 py-2">No File</span>
                        )}
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger rounded-pill"
                          onClick={() => handleDeleteApp(app.id)}
                        >
                          <i className="bi bi-trash" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* TAB 4: Security & PIN */}
        {activeTab === 'security' && (
          <div className="row">
            <div className="col-lg-6">
              <div className="portal-card-clean">
                <h4 className="fw-bold text-dark mb-2">
                  <i className="bi bi-key-fill text-warning me-2" /> Change HR Passcode
                </h4>
                <p className="text-muted small mb-4">
                  Update the passcode used to unlock this HR CMS. Once changed, the new passcode
                  syncs immediately across your phone and desktop.
                </p>

                <form onSubmit={handleChangePin}>
                  <div className="mb-3">
                    <label htmlFor="currentPasscodeInput" className="form-label-clean">
                      Current Passcode *
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-clean"
                      id="currentPasscodeInput"
                      placeholder="Enter your existing PIN"
                      value={currentPin}
                      onChange={(e) => setCurrentPin(e.target.value)}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="newPasscodeInput" className="form-label-clean">
                      New Passcode (min 4 characters) *
                    </label>
                    <div className="input-group">
                      <input
                        type={showNewPin ? 'text' : 'password'}
                        className="form-control form-control-clean"
                        id="newPasscodeInput"
                        placeholder="Enter your new secure PIN"
                        value={newPin}
                        onChange={(e) => setNewPin(e.target.value)}
                        required
                      />
                      <button
                        className="btn btn-outline-secondary"
                        type="button"
                        onClick={() => setShowNewPin((prev) => !prev)}
                        style={{
                          borderColor: '#cbd5e1',
                          background: '#f8fafc',
                          color: '#64748b',
                        }}
                      >
                        <i className={`bi ${showNewPin ? 'bi-eye-slash' : 'bi-eye'}`} />
                      </button>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label htmlFor="confirmPasscodeInput" className="form-label-clean">
                      Confirm New Passcode *
                    </label>
                    <input
                      type="password"
                      className="form-control form-control-clean"
                      id="confirmPasscodeInput"
                      placeholder="Re-enter your new PIN"
                      value={confirmPin}
                      onChange={(e) => setConfirmPin(e.target.value)}
                      required
                    />
                  </div>

                  {pinAlert && (
                    <div className={`alert alert-${pinAlert.type} mt-3`}>{pinAlert.message}</div>
                  )}

                  <div className="mt-4 pt-3 border-top border-light-subtle">
                    <button
                      type="submit"
                      className="btn btn-portal-primary px-4 fw-semibold"
                      disabled={savingPin}
                    >
                      {savingPin ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" /> Updating
                          Passcode...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-check-circle-fill me-1" /> Save New Passcode
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="portal-card-clean">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-phone-vibrate text-primary me-2" /> How to Add HR Portal to
                  Your Phone
                </h5>
                <p className="text-muted small mb-3">
                  You don&apos;t need to type the URL every time! Save it as a phone app in 2
                  steps:
                </p>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                >
                  <strong className="text-dark d-block mb-1">
                    <i className="bi bi-apple text-dark me-1" /> On iPhone (Safari):
                  </strong>
                  <ol className="text-muted small ps-3 mb-0" style={{ lineHeight: 1.8 }}>
                    <li>Open this link in Safari browser.</li>
                    <li>
                      Tap the <strong>Share</strong> button (box with upward arrow at bottom).
                    </li>
                    <li>
                      Scroll down and tap <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
                    </li>
                    <li>
                      Tap <strong>Add</strong>. A Techbizz HR app icon appears on your home
                      screen!
                    </li>
                  </ol>
                </div>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                >
                  <strong className="text-dark d-block mb-1">
                    <i className="bi bi-android2 text-success me-1" /> On Android (Chrome):
                  </strong>
                  <ol className="text-muted small ps-3 mb-0" style={{ lineHeight: 1.8 }}>
                    <li>Open this link in Google Chrome.</li>
                    <li>
                      Tap the <strong>3 vertical dots</strong> (top right corner).
                    </li>
                    <li>
                      Select <strong>&ldquo;Add to Home screen&rdquo;</strong> (or{' '}
                      <strong>&ldquo;Install app&rdquo;</strong>).
                    </li>
                    <li>
                      Tap <strong>Install</strong>. Done!
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: Cloud Sync */}
        {activeTab === 'supabase' && (
          <div className="row">
            <div className="col-lg-6">
              <div className="portal-card-clean mb-4">
                <h4 className="fw-bold text-dark mb-2">
                  <i className="bi bi-cloud-check-fill text-success me-2" /> Supabase Cloud Status
                </h4>
                <p className="text-muted small mb-4">
                  Your portal is connected to the official Techbizz production database and resume
                  storage bucket.
                </p>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ background: '#f0fdf4', border: '1px solid #bbf7d0' }}
                >
                  <span className="text-muted small d-block">Project URL:</span>
                  <strong className="text-dark small text-break">{supabaseUrl}</strong>
                </div>

                <div
                  className="p-3 rounded-3 mb-3"
                  style={{ background: '#f0f9ff', border: '1px solid #bae6fd' }}
                >
                  <span className="text-muted small d-block">Database Status:</span>
                  <strong className="text-dark small">
                    <i className="bi bi-check-circle-fill text-success me-1" /> Active &amp; Live
                    (Tables: jobs, applications)
                  </strong>
                </div>

                <div
                  className="p-3 rounded-3"
                  style={{ background: '#ecfdf5', border: '1px solid #a7f3d0' }}
                >
                  <span className="text-muted small d-block">Resume Storage Bucket:</span>
                  <strong className="text-dark small">
                    <i className="bi bi-check-circle-fill text-success me-1" /> resumes (Public
                    cloud bucket active)
                  </strong>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="portal-card-clean">
                <h5 className="fw-bold text-dark mb-3">
                  <i className="bi bi-shield-lock-fill text-warning me-2" /> Data Safety &amp;
                  Backup
                </h5>
                <p className="text-muted small mb-3">
                  Download a local JSON backup of all jobs and applications anytime:
                </p>

                <div className="d-flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn btn-portal-primary px-3"
                    onClick={handleExportBackup}
                  >
                    <i className="bi bi-download me-1" /> Download JSON Backup
                  </button>
                  <button
                    type="button"
                    className="btn btn-portal-outline px-3"
                    onClick={() => importInputRef.current?.click()}
                  >
                    <i className="bi bi-upload me-1" /> Import Backup
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept=".json"
                    style={{ display: 'none' }}
                    onChange={handleImportBackup}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* PWA Add to Phone Modal */}
      {pwaModalOpen && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            onClick={() => setPwaModalOpen(false)}
          >
            <div
              className="modal-dialog modal-dialog-centered"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="modal-content border-0 shadow-lg"
                style={{ borderRadius: '20px', overflow: 'hidden' }}
              >
                <div
                  className="modal-header border-0 pb-0"
                  style={{
                    background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)',
                    padding: '22px 24px',
                  }}
                >
                  <div className="d-flex align-items-center gap-3">
                    <div
                      className="d-flex align-items-center justify-content-center bg-white shadow-sm rounded-4"
                      style={{
                        width: '54px',
                        height: '54px',
                        padding: '7px',
                        border: '1px solid #bae6fd',
                      }}
                    >
                      <img
                        src="/assets/img/fevicon.png"
                        alt="Techbizz HR"
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div>
                      <h5 className="modal-title fw-bold text-dark mb-0">
                        Techbizz HR Mobile App
                      </h5>
                      <span className="badge bg-success-subtle text-success border border-success-subtle px-2 py-1 mt-1 small">
                        <i className="bi bi-phone-fill me-1" /> 1-Tap Home Screen App
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={() => setPwaModalOpen(false)}
                  />
                </div>

                <div className="modal-body p-4">
                  <div
                    className="p-3 rounded-3 mb-4"
                    style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <span
                        className="text-uppercase fw-bold text-muted"
                        style={{ fontSize: '0.72rem', letterSpacing: '0.5px' }}
                      >
                        <i className="bi bi-phone me-1" /> What will appear on your phone screen
                      </span>
                      <span className="badge bg-primary text-white" style={{ fontSize: '0.68rem' }}>
                        Standalone App
                      </span>
                    </div>
                    <div className="d-flex align-items-center gap-3 p-3 bg-white rounded-3 border">
                      <div
                        className="d-flex align-items-center justify-content-center rounded-3 shadow-sm"
                        style={{
                          width: '50px',
                          height: '50px',
                          background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
                          padding: '8px',
                        }}
                      >
                        <img
                          src="/assets/img/fevicon.png"
                          alt="Techbizz Logo"
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain',
                            filter: 'brightness(0) invert(1)',
                          }}
                        />
                      </div>
                      <div className="flex-grow-1">
                        <strong className="text-dark d-block fw-bold">Techbizz HR</strong>
                        <span className="text-muted small d-block">
                          Opens full-screen directly without browser URL bars, tabs, or bookmarks
                        </span>
                      </div>
                      <i className="bi bi-check-circle-fill text-success fs-5" />
                    </div>
                  </div>

                  {deferredPrompt && (
                    <div className="mb-4">
                      <button
                        type="button"
                        className="btn btn-success w-100 py-2 fw-semibold rounded-pill shadow-sm"
                        onClick={handleTriggerNativeInstall}
                      >
                        <i className="bi bi-download me-1" /> Tap to Install App on Phone Now
                      </button>
                      <div className="text-center text-muted small mt-1">
                        Direct 1-tap native installation is ready
                      </div>
                      <hr className="my-3" />
                    </div>
                  )}

                  <h6 className="fw-bold text-dark mb-2" style={{ fontSize: '0.88rem' }}>
                    <i className="bi bi-gear-fill text-secondary me-1" /> Easy 2-Step Setup
                    Instructions:
                  </h6>

                  <ul className="nav nav-pills nav-fill mb-3" role="tablist">
                    <li className="nav-item" role="presentation">
                      <button
                        type="button"
                        className={`nav-link py-2 fw-semibold small${
                          pwaDeviceTab === 'android' ? ' active' : ''
                        }`}
                        onClick={() => setPwaDeviceTab('android')}
                      >
                        <i className="bi bi-android2 me-1 text-success" /> Android (Chrome)
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        type="button"
                        className={`nav-link py-2 fw-semibold small${
                          pwaDeviceTab === 'ios' ? ' active' : ''
                        }`}
                        onClick={() => setPwaDeviceTab('ios')}
                      >
                        <i className="bi bi-apple me-1 text-dark" /> iPhone (Safari)
                      </button>
                    </li>
                  </ul>

                  {pwaDeviceTab === 'android' ? (
                    <div
                      className="p-3 rounded-3"
                      style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                    >
                      <ol className="text-secondary small ps-3 mb-0" style={{ lineHeight: 1.9 }}>
                        <li>
                          In Google Chrome, tap the <strong>3 dots (⋮)</strong> at top right.
                        </li>
                        <li>
                          Tap <strong>&ldquo;Install app&rdquo;</strong> or{' '}
                          <strong>&ldquo;Add to Home screen&rdquo;</strong>.
                        </li>
                        <li>
                          Tap <strong>&ldquo;Install&rdquo;</strong>. Done! The{' '}
                          <strong>Techbizz HR</strong> app icon is on your home screen.
                        </li>
                      </ol>
                    </div>
                  ) : (
                    <div
                      className="p-3 rounded-3"
                      style={{ background: '#f8fafc', border: '1px solid #e2e8f0' }}
                    >
                      <ol className="text-secondary small ps-3 mb-0" style={{ lineHeight: 1.9 }}>
                        <li>
                          In Safari browser, tap the <strong>Share</strong> button{' '}
                          <i className="bi bi-box-arrow-up text-primary" /> at bottom center.
                        </li>
                        <li>
                          Scroll down and tap{' '}
                          <strong>
                            &ldquo;Add to Home Screen&rdquo;{' '}
                            <i className="bi bi-plus-square text-dark" />
                          </strong>
                          .
                        </li>
                        <li>
                          Tap <strong>&ldquo;Add&rdquo;</strong> at top right. The{' '}
                          <strong>Techbizz HR</strong> app icon is on your home screen.
                        </li>
                      </ol>
                    </div>
                  )}

                  <div className="mt-4 pt-3 border-top d-flex gap-2">
                    <button
                      type="button"
                      className="btn btn-outline-secondary btn-sm flex-grow-1 rounded-pill fw-semibold"
                      onClick={handleCopyPortalLink}
                    >
                      <i className="bi bi-link-45deg me-1" /> Copy HR Portal Link
                    </button>
                    <button
                      type="button"
                      className="btn btn-portal-primary btn-sm px-4 rounded-pill fw-semibold"
                      onClick={() => setPwaModalOpen(false)}
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={() => setPwaModalOpen(false)} />
        </>
      )}
    </>
  );
}
