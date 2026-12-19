import { useId, useState } from 'react';
import { useSearchParams } from 'react-router';
import { brand, contact, hubs } from '../content.js';

const whoOptions = ['An individual', 'A business owner', 'A private limited company', 'An auditor or accountant'];
const allServices = hubs.flatMap(h => h.services);
const startNote = contact.whatsapp ? 'This opens WhatsApp with your message ready to send.'
  : contact.email ? 'This opens your email app with the message ready to send.'
  : 'Please leave out passwords, OTPs and card numbers.';

// Opens WhatsApp or email with the message filled in. Nothing is stored by the website.
export default function EnquiryForm({ service = '', who = 'An individual', title = 'Tell us what you need' }) {
  const id = useId();
  const [params] = useSearchParams();
  const wanted = params.get('service');
  const [f, setF] = useState({
    name: '', phone: '', who, message: '',
    service: allServices.some(s => s.id === wanted) ? wanted : service,
  });
  const [err, setErr] = useState({});
  const [note, setNote] = useState({ text: startNote, warn: false });

  const set = k => e => { setF({ ...f, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: '' }); };

  const submit = e => {
    e.preventDefault();
    const phone = f.phone.replace(/\D/g, '').replace(/^(91|0)(?=\d{10}$)/, '');
    const errors = {
      name: f.name.trim() ? '' : 'Please enter your name.',
      phone: /^[6-9]\d{9}$/.test(phone) ? '' : 'Please enter a 10-digit Indian mobile number.',
    };
    setErr(errors);
    const bad = ['name', 'phone'].find(k => errors[k]);
    if (bad) return document.getElementById(`${id}-${bad}`).focus();

    const svc = allServices.find(s => s.id === f.service)?.name || 'Not sure yet';
    const text = [`Enquiry for ${brand.name}`, `Name: ${f.name.trim()}`, `Mobile: ${phone}`, `I am: ${f.who}`, `Service: ${svc}`,
      f.message.trim() && `Message: ${f.message.trim()}`].filter(Boolean).join('\n');

    if (contact.whatsapp) {
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      setNote({ text: 'WhatsApp should now be open. Press send there to reach us.', warn: false });
    } else if (contact.email) {
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(text)}`;
      setNote({ text: 'Your email app should now be open. Press send there to reach us.', warn: false });
    } else {
      setNote({ text: 'Nothing was sent. This website is not connected to a WhatsApp number or email yet.', warn: true });
    }
  };

  const field = (k, label, input) => (
    <div className="field">
      <label htmlFor={`${id}-${k}`}>{label}</label>
      {input}
      {err[k] && <span className="err" id={`${id}-${k}-err`}>{err[k]}</span>}
    </div>
  );
  const invalid = k => err[k] ? { 'aria-invalid': true, 'aria-describedby': `${id}-${k}-err` } : {};

  return (
    <form className="enq" noValidate onSubmit={submit}>
      <h2>{title}</h2>
      {field('name', 'Your name', <input id={`${id}-name`} autoComplete="name" required value={f.name} onChange={set('name')} {...invalid('name')} />)}
      {field('phone', 'Mobile number', <input id={`${id}-phone`} type="tel" inputMode="tel" autoComplete="tel" required value={f.phone} onChange={set('phone')} {...invalid('phone')} />)}
      {field('who', 'I am', <select id={`${id}-who`} value={f.who} onChange={set('who')}>{whoOptions.map(o => <option key={o}>{o}</option>)}</select>)}
      {field('service', 'I need help with', (
        <select id={`${id}-service`} value={f.service} onChange={set('service')}>
          <option value="">Not sure yet</option>
          {hubs.map(h => <optgroup key={h.slug} label={h.name}>{h.services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</optgroup>)}
        </select>
      ))}
      <div className="field wide">
        <label htmlFor={`${id}-msg`}>Message (optional)</label>
        <textarea id={`${id}-msg`} rows="3" value={f.message} onChange={set('message')} />
      </div>
      <button className="btn wide" type="submit">Send enquiry</button>
      <p className={`note wide${note.warn ? ' warn' : ''}`} role="status" aria-live="polite">{note.text}</p>
    </form>
  );
}
