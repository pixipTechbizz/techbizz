'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  getJobs,
  getJobsAsync,
  getWhatsAppLink,
  HR_EMAIL,
  HR_PHONE_DISPLAY,
  submitApplicationAsync,
} from '@/lib/career-engine';
import type { JobOpening } from '@/types/career';

const EXPERIENCE_OPTIONS = [
  { label: 'Fresher (0 - 1 Year)', value: 'Fresher (0 - 1 Year)', years: 0.5 },
  { label: '1 - 2 Years', value: '1 - 2 Years', years: 1.5 },
  { label: '2 - 3 Years', value: '2 - 3 Years', years: 2.5 },
  { label: '3 - 5 Years', value: '3 - 5 Years', years: 4.0 },
  { label: '5 - 8 Years', value: '5 - 8 Years', years: 6.5 },
  { label: '8+ Years (Expert / Lead)', value: '8+ Years (Expert/Lead)', years: 8.5 },
];

type DeptFilter =
  | 'all'
  | 'Site Operations & Engineering'
  | 'Design & Engineering'
  | 'Sales & Business Development';

export function CareerPortalClient() {
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeDept, setActiveDept] = useState<DeptFilter>('all');

  // Application modal state
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [experience, setExperience] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('Immediate');
  const [note, setNote] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitAlert, setSubmitAlert] = useState<{
    type: 'success' | 'warning' | 'danger';
    message: string;
    whatsappHref?: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const fetched = await getJobsAsync(true);
        if (active) setJobs(fetched.filter((j) => j.status === 'active'));
      } catch {
        if (active) setJobs(getJobs(true));
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const counts = useMemo(() => {
    return {
      all: jobs.length,
      eng: jobs.filter(
        (j) => j.department.includes('Engineering') || j.department.includes('Operations')
      ).length,
      design: jobs.filter(
        (j) => j.department.includes('Design') || j.department.includes('CAD')
      ).length,
      sales: jobs.filter(
        (j) => j.department.includes('Sales') || j.department.includes('Business')
      ).length,
    };
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    if (activeDept === 'all') return jobs;
    return jobs.filter((job) => {
      if (job.department.includes(activeDept)) return true;
      if (
        activeDept === 'Site Operations & Engineering' &&
        job.department.includes('Operations')
      ) {
        return true;
      }
      return false;
    });
  }, [jobs, activeDept]);

  const selectedExpYears = useMemo(() => {
    const found = EXPERIENCE_OPTIONS.find((opt) => opt.value === experience);
    return found ? found.years : null;
  }, [experience]);

  const openModal = (job: JobOpening) => {
    setSelectedJob(job);
    setExperience('');
    setSubmitAlert(null);
    setResumeFile(null);
  };

  const closeModal = () => {
    setSelectedJob(null);
    setSubmitAlert(null);
  };

  const handleApplicationSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedJob) return;

    if (!resumeFile) {
      setSubmitAlert({
        type: 'warning',
        message: 'Please select your resume file.',
      });
      return;
    }

    setSubmitting(true);
    setSubmitAlert(null);

    const readAsDataUrl = (file: File): Promise<string> =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string) || '');
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsDataURL(file);
      });

    try {
      const resumeDataUrl = await readAsDataUrl(resumeFile);
      const saved = await submitApplicationAsync(
        {
          jobId: selectedJob.id,
          jobTitle: selectedJob.title,
          fullName,
          email,
          phone,
          city,
          experience,
          noticePeriod,
          note,
          resumeFileName: resumeFile.name,
          resumeFileSize: `${(resumeFile.size / 1024).toFixed(1)} KB`,
          resumeDataUrl,
        },
        resumeFile
      );

      setSubmitAlert({
        type: 'success',
        message: `Application Submitted & Delivered to HR! Your details and resume have been securely saved and dispatched to HR Email (${HR_EMAIL}).`,
        whatsappHref: getWhatsAppLink(
          saved.jobTitle,
          saved.fullName,
          saved.phone,
          saved.experience
        ),
      });
    } catch {
      setSubmitAlert({
        type: 'danger',
        message: 'Error reading resume file. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-career">
      {/* Clean Bright Hero Section */}
      <header className="career-hero-clean">
        <div className="container">
          <div className="hero-eyebrow">
            <i className="bi bi-stars" /> We Are Hiring &bull; Build with Techbizz
          </div>
          <h1 className="hero-headline">
            Join our Team in <span className="text-gradient">LED &amp; Security Tech</span>
          </h1>
          <p className="hero-subtext">
            Build high-impact commercial LED video walls, smart control rooms, and enterprise
            security systems. Join a fast-growing, engineering-driven team in Delhi-NCR.
          </p>

          <div className="filter-pills-wrap">
            <button
              type="button"
              className={`filter-pill${activeDept === 'all' ? ' active' : ''}`}
              onClick={() => setActiveDept('all')}
            >
              All Roles ({counts.all})
            </button>
            <button
              type="button"
              className={`filter-pill${
                activeDept === 'Site Operations & Engineering' ? ' active' : ''
              }`}
              onClick={() => setActiveDept('Site Operations & Engineering')}
            >
              Engineering ({counts.eng})
            </button>
            <button
              type="button"
              className={`filter-pill${
                activeDept === 'Design & Engineering' ? ' active' : ''
              }`}
              onClick={() => setActiveDept('Design & Engineering')}
            >
              Design &amp; CAD ({counts.design})
            </button>
            <button
              type="button"
              className={`filter-pill${
                activeDept === 'Sales & Business Development' ? ' active' : ''
              }`}
              onClick={() => setActiveDept('Sales & Business Development')}
            >
              B2B Sales ({counts.sales})
            </button>
          </div>
        </div>
      </header>

      {/* Openings Section */}
      <main className="py-5" id="openingsSection">
        <div className="container">
          <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 pb-2 border-bottom border-light-subtle gap-3">
            <div>
              <h4 className="fw-bold text-dark mb-1">Current Open Positions</h4>
              <p className="text-muted small mb-0">
                Direct company payroll &bull; Real field site experience &bull; Performance
                incentives
              </p>
            </div>
            <div>
              <span
                className="badge px-3 py-2 rounded-pill"
                style={{
                  background: '#ecfdf5',
                  color: '#065f46',
                  border: '1px solid #a7f3d0',
                }}
              >
                <i className="bi bi-lightning-charge-fill me-1 text-success" /> Direct HR Route
                Active
              </span>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading openings...</span>
              </div>
              <p className="text-muted mt-3">Connecting to Techbizz Cloud...</p>
            </div>
          ) : filteredJobs.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-briefcase text-muted" style={{ fontSize: '3rem' }} />
              <h4 className="text-dark mt-3 fw-bold">No Openings Found in this Category</h4>
              <p className="text-muted">
                Feel free to send your general resume directly to our HR team.
              </p>
              <a
                href="https://wa.me/917838666145?text=Hello%20Techbizz%20HR,%20sharing%20my%20resume%20for%20future%20opportunities."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success rounded-pill px-4"
              >
                <i className="bi bi-whatsapp me-1" /> Send General Resume on WhatsApp
              </a>
            </div>
          ) : (
            <div className="row g-4">
              {filteredJobs.map((job) => {
                const reqItems = Array.isArray(job.requirements)
                  ? job.requirements.slice(0, 3)
                  : [];
                const whatsAppLink = getWhatsAppLink(
                  job.title,
                  '',
                  '',
                  `${job.minExperience || 0} Yrs`
                );

                return (
                  <div className="col-lg-4 col-md-6" key={job.id}>
                    <div className="job-card-clean">
                      <div>
                        <div className="card-top-header">
                          <span className="dept-badge-clean">{job.department}</span>
                          <span className="job-date-text">
                            <i className="bi bi-clock me-1" />
                            {job.date || 'Recent'}
                          </span>
                        </div>
                        <h3 className="job-title-clean">{job.title}</h3>

                        <div className="job-meta-chips">
                          <span className="clean-chip loc">
                            <i className="bi bi-geo-alt-fill" />{' '}
                            {job.location || 'Ghaziabad, UP'}
                          </span>
                          <span className="clean-chip exp">
                            <i className="bi bi-briefcase-fill" /> Min {job.minExperience || 0}{' '}
                            Yr{job.minExperience > 1 ? 's' : ''}
                          </span>
                          <span className="clean-chip salary">
                            <i className="bi bi-cash-stack" /> {job.salary || 'Competitive'}
                          </span>
                        </div>

                        <p className="job-desc-clean">{job.description || ''}</p>

                        <ul className="req-list-clean">
                          {reqItems.map((req, idx) => (
                            <li key={idx}>{req}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="card-actions-row">
                        <button
                          type="button"
                          className="btn-apply-primary"
                          onClick={() => openModal(job)}
                        >
                          <i className="bi bi-send-fill" /> Apply Now
                        </button>
                        <a
                          href={whatsAppLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-whatsapp-icon"
                          title="Instant Chat with HR on WhatsApp"
                        >
                          <i className="bi bi-whatsapp" />
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Application Modal */}
      {selectedJob && (
        <>
          <div
            className="modal fade show d-block"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="applyModalLabel"
            onClick={closeModal}
          >
            <div
              className="modal-dialog modal-dialog-centered modal-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-content modal-content-clean">
                <div className="modal-header modal-header-clean">
                  <div>
                    <h5 className="modal-title fw-bold text-dark mb-1" id="applyModalLabel">
                      Apply for Position
                    </h5>
                    <span className="dept-badge-clean">{selectedJob.department}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-close"
                    aria-label="Close"
                    onClick={closeModal}
                  />
                </div>

                <form onSubmit={handleApplicationSubmit}>
                  <div className="modal-body modal-body-clean">
                    <div
                      className="p-3 rounded-3 mb-4"
                      style={{ background: '#f0f9ff', border: '1px solid #bae6fd' }}
                    >
                      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                        <div>
                          <span className="text-muted small d-block">Applying for:</span>
                          <strong className="text-dark fs-5">{selectedJob.title}</strong>
                        </div>
                        <div className="text-md-end">
                          <span
                            className="badge"
                            style={{
                              background: '#fef3c7',
                              color: '#92400e',
                              border: '1px solid #fde68a',
                            }}
                          >
                            Min Exp: {selectedJob.minExperience || 0} Yrs
                          </span>
                          <span
                            className="badge ms-1"
                            style={{
                              background: '#ecfdf5',
                              color: '#065f46',
                              border: '1px solid #a7f3d0',
                            }}
                          >
                            {selectedJob.salary || 'Competitive'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="row g-3">
                      <div className="col-md-6">
                        <label htmlFor="candidateName" className="form-label-clean">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-clean"
                          id="candidateName"
                          placeholder="Enter your full name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="candidatePhone" className="form-label-clean">
                          Mobile / WhatsApp Number *
                        </label>
                        <input
                          type="tel"
                          className="form-control form-control-clean"
                          id="candidatePhone"
                          placeholder="10-digit mobile number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="candidateEmail" className="form-label-clean">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          className="form-control form-control-clean"
                          id="candidateEmail"
                          placeholder="your.name@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="candidateCity" className="form-label-clean">
                          Current City / Location *
                        </label>
                        <input
                          type="text"
                          className="form-control form-control-clean"
                          id="candidateCity"
                          placeholder="e.g. Ghaziabad, Noida, Delhi"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          required
                        />
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="candidateExpSelect" className="form-label-clean">
                          Total Relevant Experience *
                        </label>
                        <select
                          className="form-select form-select-clean"
                          id="candidateExpSelect"
                          value={experience}
                          onChange={(e) => setExperience(e.target.value)}
                          required
                        >
                          <option value="" disabled>
                            -- Select Your Experience --
                          </option>
                          {EXPERIENCE_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>

                        {selectedExpYears !== null && (
                          <div className="mt-2">
                            {selectedExpYears >= (selectedJob.minExperience || 0) ? (
                              <span
                                className="badge px-3 py-2 rounded-pill"
                                style={{
                                  background: '#ecfdf5',
                                  color: '#065f46',
                                  border: '1px solid #a7f3d0',
                                }}
                              >
                                <i className="bi bi-check-circle-fill me-1 text-success" /> Meets
                                experience criteria ({selectedJob.minExperience || 0} Yrs required)
                              </span>
                            ) : (
                              <span
                                className="badge px-3 py-2 rounded-pill"
                                style={{
                                  background: '#fef3c7',
                                  color: '#92400e',
                                  border: '1px solid #fde68a',
                                }}
                              >
                                <i className="bi bi-info-circle-fill me-1 text-warning" /> Role
                                specifies min {selectedJob.minExperience || 0} Yrs, but candidates
                                are welcome to apply!
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="col-md-6">
                        <label htmlFor="candidateNotice" className="form-label-clean">
                          Notice Period / Availability *
                        </label>
                        <select
                          className="form-select form-select-clean"
                          id="candidateNotice"
                          value={noticePeriod}
                          onChange={(e) => setNoticePeriod(e.target.value)}
                          required
                        >
                          <option value="Immediate">Immediate Joiner (0 - 7 Days)</option>
                          <option value="15 Days">15 Days</option>
                          <option value="1 Month">1 Month</option>
                          <option value="2 Months+">2 Months+</option>
                        </select>
                      </div>

                      <div className="col-12">
                        <label htmlFor="candidateResume" className="form-label-clean">
                          Upload Resume / CV (PDF, DOCX, Max 10MB) *
                        </label>
                        <input
                          type="file"
                          className="form-control form-control-clean"
                          id="candidateResume"
                          accept=".pdf,.doc,.docx"
                          onChange={(e) =>
                            setResumeFile(e.target.files?.[0] || null)
                          }
                          required
                        />
                        <div className="form-text text-muted small mt-1">
                          <i className="bi bi-shield-check text-success me-1" /> Your resume is
                          securely uploaded directly to Techbizz Cloud Storage.
                        </div>
                      </div>

                      <div className="col-12">
                        <label htmlFor="candidateNote" className="form-label-clean">
                          Key Skills or Past Projects (Optional)
                        </label>
                        <textarea
                          className="form-control form-control-clean"
                          id="candidateNote"
                          rows={2}
                          placeholder="Mention tools, NovaStar controllers, AutoCAD experience, or past projects..."
                          value={note}
                          onChange={(e) => setNote(e.target.value)}
                        />
                      </div>
                    </div>

                    {submitAlert && (
                      <div className={`alert alert-${submitAlert.type} mt-3`} role="alert">
                        <div>{submitAlert.message}</div>
                        {submitAlert.whatsappHref && (
                          <div className="mt-3">
                            <span className="small text-muted d-block mb-2">
                              Want instant priority confirmation on WhatsApp?
                            </span>
                            <a
                              href={submitAlert.whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn btn-sm btn-success rounded-pill fw-semibold"
                            >
                              <i className="bi bi-whatsapp me-1" /> Chat with HR on WhatsApp (
                              {HR_PHONE_DISPLAY})
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    <div
                      className="p-3 rounded-3 mt-4"
                      style={{ background: '#f0fdf4', border: '1px dashed #bbf7d0' }}
                    >
                      <span className="text-muted small d-block mb-2">
                        Want to directly notify HR on WhatsApp as well?
                      </span>
                      <a
                        href={getWhatsAppLink(selectedJob.title, fullName, phone, experience)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm btn-success rounded-pill px-3 py-1 d-inline-flex align-items-center gap-1"
                      >
                        <i className="bi bi-whatsapp" /> Chat on HR WhatsApp ({HR_PHONE_DISPLAY})
                      </a>
                    </div>
                  </div>

                  <div
                    className="modal-footer"
                    style={{ borderTop: '1px solid #e2e8f0', padding: '16px 24px' }}
                  >
                    <button
                      type="button"
                      className="btn btn-outline-secondary rounded-pill px-4"
                      onClick={closeModal}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="btn btn-apply-primary px-4"
                      disabled={submitting}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" /> Submitting
                          Profile...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-send-fill me-1" /> Submit Application
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" onClick={closeModal} />
        </>
      )}
    </div>
  );
}
