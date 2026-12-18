'use client';

import { useState, type FormEvent } from 'react';

interface ContactFormData {
  fullname: string;
  email: string;
  phone: string;
  state: string;
  message: string;
}

const INITIAL_FORM: ContactFormData = {
  fullname: '',
  email: '',
  phone: '',
  state: '',
  message: '',
};

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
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
      const response = await fetch('https://formspree.io/f/xgvoyyel', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatusMessage({
          type: 'success',
          text: 'Thank you for your submission! Our team will reach out shortly.',
        });
        setFormData(INITIAL_FORM);
      } else {
        setStatusMessage({
          type: 'error',
          text: 'Oops! There was an issue submitting your form. Please try again.',
        });
      }
    } catch {
      setStatusMessage({
        type: 'error',
        text: 'There was an error submitting your form. Please try again or call 0120 421 3799.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <div className="form-column">
          <label htmlFor="fullname">Full Name:</label>
          <input
            type="text"
            id="fullname"
            name="fullname"
            placeholder="Enter your full name"
            value={formData.fullname}
            onChange={(e) => setFormData({ ...formData, fullname: e.target.value })}
            required
          />
        </div>
        <div className="form-column">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="form-row">
        <div className="form-column">
          <label htmlFor="phone">Phone Number:</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Enter your 10-digit phone number"
            pattern="[0-9]{10}"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
        </div>
        <div className="form-column">
          <label htmlFor="state">State/Region:</label>
          <input
            type="text"
            id="state"
            name="state"
            placeholder="Enter your state/region"
            value={formData.state}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            required
          />
        </div>
      </div>

      <label htmlFor="message">Message:</label>
      <textarea
        id="message"
        name="message"
        placeholder="Enter your message"
        value={formData.message}
        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        required
      />

      {statusMessage && (
        <div
          className={`alert ${
            statusMessage.type === 'success' ? 'alert-success' : 'alert-danger'
          } mt-2 mb-3`}
          role="alert"
        >
          {statusMessage.text}
        </div>
      )}

      <button type="submit" disabled={submitting}>
        {submitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
