'use client';

import { useState, type FormEvent } from 'react';

interface DemoFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  screenType: 'indoor' | 'outdoor';
  message: string;
}

const INITIAL_DEMO: DemoFormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  location: '',
  screenType: 'indoor',
  message: '',
};

export function DemoForm() {
  const [formData, setFormData] = useState<DemoFormData>(INITIAL_DEMO);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch('https://formspree.io/f/xnnjodre', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          company: formData.company,
          email: formData.email,
          phone: formData.phone,
          location: formData.location,
          'screen-type': formData.screenType,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setStatusMessage({
          type: 'success',
          text: 'Thank you! Your Experience Center demo request has been received.',
        });
        setFormData(INITIAL_DEMO);
      } else {
        setStatusMessage({
          type: 'error',
          text: 'Oops! There was an issue submitting your demo request.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'Network error submitting your request. Please call 0120 421 3799.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="name" className="form-label">
            Name:
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label htmlFor="company" className="form-label">
            Company:
          </label>
          <input
            type="text"
            className="form-control"
            id="company"
            name="company"
            placeholder="Your Company"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="email" className="form-label">
            Email:
          </label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label htmlFor="phone" className="form-label">
            Phone:
          </label>
          <input
            type="tel"
            className="form-control"
            id="phone"
            name="phone"
            placeholder="Your Phone"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="location" className="form-label">
            Location
          </label>
          <input
            type="text"
            className="form-control"
            id="location"
            name="location"
            placeholder="Your Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
          />
        </div>
        <div className="col-md-6 mb-3">
          <label htmlFor="screen-type" className="form-label">
            For the Led Application:
          </label>
          <select
            id="screen-type"
            name="screen-type"
            className="form-select"
            value={formData.screenType}
            onChange={(e) =>
              setFormData({
                ...formData,
                screenType: e.target.value as 'indoor' | 'outdoor',
              })
            }
          >
            <option value="indoor">Indoor</option>
            <option value="outdoor">Outdoor</option>
          </select>
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="message" className="form-label">
          Message:
        </label>
        <textarea
          className="form-control"
          id="message"
          name="message"
          rows={3}
          placeholder="Your Message"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          required
        />
      </div>

      {statusMessage && (
        <div
          className={`alert ${
            statusMessage.type === 'success' ? 'alert-success' : 'alert-danger'
          } mb-3`}
          role="alert"
        >
          {statusMessage.text}
        </div>
      )}

      <div className="text-center">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit'}
        </button>
      </div>
    </form>
  );
}
