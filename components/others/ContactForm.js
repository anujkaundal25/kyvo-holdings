'use client';

import { useEffect, useState } from 'react';
import { FiCheckCircle, FiAlertCircle, FiSend } from 'react-icons/fi';
import HeadingText from './HeadingText';

const eventTypes = ['Wedding', 'Corporate event', 'Private party', 'Celebration', 'Event management only', 'Something else'];
const initial = { name: '', email: '', phone: '', eventType: '', date: '', guests: '', message: '', website: '' };

export function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Enter a valid email address, like name@example.com.';
  if (v.phone.trim() && v.phone.replace(/\D/g, '').length < 10) e.phone = 'Enter a phone number with at least 10 digits.';
  if (!v.eventType) e.eventType = 'Choose the type of event.';
  if (v.guests && (!/^\d+$/.test(v.guests) || Number(v.guests) < 1 || Number(v.guests) > 5000)) e.guests = 'Enter a guest count between 1 and 5,000.';
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).';
  return e;
}

export default function ContactForm({ selectedService = '' }) {
  const [service, setService] = useState(selectedService);
  const [values, setValues] = useState(() => ({
    ...initial,
    message: selectedService ? `I am interested in ${selectedService}. ` : '',
  }));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  useEffect(() => {
    const queryService = new URLSearchParams(window.location.search).get('service');
    if (!queryService) return;

    setService(queryService);
    setValues((current) => ({
      ...current,
      message: `I am interested in ${queryService}. `,
    }));
  }, []);

  const update = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };
  const blur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
    setErrors(validate(values));
  };

  async function onSubmit(ev) {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    setTouched({ name: true, email: true, phone: true, eventType: true, guests: true, message: true });
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setValues({
        ...initial,
        message: service ? `I am interested in ${service}. ` : '',
      });
      setTouched({});
    } catch {
      setStatus('error');
    }
  }

  const fieldProps = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    onChange: (e) => update(name, e.target.value),
    onBlur: () => blur(name),
    'aria-invalid': touched[name] && errors[name] ? 'true' : undefined,
    'aria-describedby': touched[name] && errors[name] ? `e-${name}` : undefined,
    className: `field ${touched[name] && errors[name] ? '!border-red-600' : ''}`,
  });
  const Err = ({ name }) =>
    touched[name] && errors[name] ? (
      <p id={`e-${name}`} className="mt-1.5 text-sm text-red-700">{errors[name]}</p>
    ) : null;

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col items-start gap-4 bg-white p-8 sm:p-10">
        <FiCheckCircle size={40} className="text-brass" aria-hidden />
        <h3 className="text-3xl">
          <HeadingText text="Message sent" />
        </h3>
        <p className="leading-relaxed text-plum">
          Thank you for reaching out. Kevin will review your details and reply within one business day.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="btn-outline-dark mt-2">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="bg-white p-6 sm:p-10" aria-label="Contact form">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className="mb-2 block text-sm font-medium text-claret-deep">Full name</label>
          <input type="text" autoComplete="name" placeholder="Jane Smith" {...fieldProps('name')} />
          <Err name="name" />
        </div>
        <div>
          <label htmlFor="f-email" className="mb-2 block text-sm font-medium text-claret-deep">Email</label>
          <input type="email" autoComplete="email" placeholder="you@example.com" {...fieldProps('email')} />
          <Err name="email" />
        </div>
        <div>
          <label htmlFor="f-phone" className="mb-2 block text-sm font-medium text-claret-deep">Phone <span className="font-normal text-plum">(optional)</span></label>
          <input type="tel" autoComplete="tel" placeholder="312-555-0123" {...fieldProps('phone')} />
          <Err name="phone" />
        </div>
        <div>
          <label htmlFor="f-eventType" className="mb-2 block text-sm font-medium text-claret-deep">Type of event</label>
          <select {...fieldProps('eventType')}>
            <option value="">Select an event type</option>
            {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <Err name="eventType" />
        </div>
        <div>
          <label htmlFor="f-date" className="mb-2 block text-sm font-medium text-claret-deep">Event date <span className="font-normal text-plum">(optional)</span></label>
          <input type="date" {...fieldProps('date')} />
        </div>
        <div>
          <label htmlFor="f-guests" className="mb-2 block text-sm font-medium text-claret-deep">Guests <span className="font-normal text-plum">(optional)</span></label>
          <input type="text" inputMode="numeric" placeholder="e.g. 80" {...fieldProps('guests')} />
          <Err name="guests" />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="f-message" className="mb-2 block text-sm font-medium text-claret-deep">Tell us about your event</label>
          <textarea rows={5} placeholder="Venue ideas, style, budget range, anything that matters to you." {...fieldProps('message')} />
          <Err name="message" />
        </div>
        {/* Honeypot: hidden from people, tempting to bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="f-website">Website</label>
          <input id="f-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={(e) => update('website', e.target.value)} />
        </div>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-6 flex items-start gap-2 text-sm text-red-700">
          <FiAlertCircle className="mt-0.5 shrink-0" aria-hidden />
          We could not send your message. Please try again, or email us directly.
        </p>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn-claret mt-8 w-full disabled:opacity-60 sm:w-auto">
        <FiSend aria-hidden /> {status === 'sending' ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
