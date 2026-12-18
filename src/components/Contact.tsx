import React, { useState } from 'react';
import { Mail, MapPin, Send } from 'lucide-react';
import { endpoint, formBody, recipient, submissionResult } from '../formSubmit';

const failures = {
  activation: 'Email delivery is pending activation. You can email me directly without submitting again.',
  busy: 'Too many attempts. Please wait before trying again.',
  rejected: 'The email service declined this submission. Try again or email me directly.',
  unavailable: 'The email service is unavailable. Please try again later.',
  unconfirmed: 'The email service did not confirm delivery. Your message may already have gone through.',
  offline: 'You appear to be offline. Reconnect before sending your message.',
};

type Status = 'idle' | 'sending' | 'success' | keyof typeof failures;

async function submitMessage(fields: { name: string; email: string; message: string }): Promise<Status> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: { Accept: 'application/json' },
      body: formBody(fields, window.location),
    });
    return await submissionResult(response);
  } catch {
    return controller.signal.aborted || navigator.onLine ? 'unconfirmed' : 'offline';
  } finally {
    window.clearTimeout(timeout);
  }
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const isSubmitting = status === 'sending';
  const failure = status === 'idle' || status === 'sending' || status === 'success' ? null : failures[status];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    e.target.setCustomValidity('');
    setStatus('idle');
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fields = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      message: formData.message.trim(),
    };
    for (const [key, value] of Object.entries(fields)) {
      if (value) continue;
      const field = e.currentTarget.elements.namedItem(key);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
        field.setCustomValidity(`Please enter your ${key}.`);
        field.reportValidity();
      }
      return;
    }

    setStatus('sending');
    const result = await submitMessage(fields);
    setStatus(result);
    if (result === 'success') setFormData({ name: '', email: '', message: '' });
  };

  const draft = `${formData.message}\r\n\r\n${formData.name}\r\n${formData.email}`;
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: recipient,
      href: `mailto:${recipient}`,
    },
    {
      icon: Send,
      label: 'Telegram',
      value: '@abhimanyu_aj',
      href: 'https://t.me/abhimanyu_aj',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Gujarat, India',
      href: 'https://www.google.com/maps/place/Gujarat',
    },
  ];

  return (
    <>
      <h1>Get in touch<span>.</span></h1>
      <p className="lede">Have a project in mind or want to collaborate? I'd love to hear from you.</p>
      <div className="contact">
        <section>
          <h2>Let's connect</h2>
          <p>I'm always interested in hearing about new opportunities, interesting projects,
            or just having a chat about technology and development. Feel free to reach out!</p>
          {contactInfo.map(info => (
            <a key={info.label} className="contact-link" href={info.href} target="_blank" rel="noopener noreferrer">
              <info.icon aria-hidden="true" /> {info.value}
            </a>
          ))}
        </section>
        <form onSubmit={handleSubmit}>
          <h2>Send a message</h2>
          <label htmlFor="name">Name</label>
          <input id="name" name="name" autoComplete="name" required value={formData.name}
            readOnly={isSubmitting} onChange={handleChange} placeholder="Your full name" />
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={formData.email}
            readOnly={isSubmitting} onChange={handleChange} placeholder="your.email@example.com" />
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={4} required value={formData.message}
            readOnly={isSubmitting} onChange={handleChange} placeholder="Tell me about your project or just say hello..." />
          <button type="submit" className="button primary" disabled={isSubmitting} aria-busy={isSubmitting}>
            {isSubmitting ? 'Sending…' : status === 'activation' ? 'Retry after activation' : failure ? 'Try again' : 'Send message'}
            <Send aria-hidden="true" />
          </button>
          <div role="status" aria-atomic="true">
            {status === 'success' && <p>Thanks! Your message was submitted successfully.</p>}
            {failure && (
              <p>
                {failure} Your draft is still here.
                <br />
                <a className="text-link" href={`mailto:${recipient}?subject=Portfolio%20contact&body=${encodeURIComponent(draft)}`}>
                  <Mail aria-hidden="true" /> Open draft in email app
                </a>
              </p>
            )}
          </div>
        </form>
      </div>
    </>
  );
}
