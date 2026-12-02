import { useEffect, useState } from 'react';
import { api } from '../api/client.js';
import { useLanguage } from '../i18n/LanguageContext.jsx';

export default function EnquiryForm({ services, selectedDate, setSelectedDate }) {
  const { t } = useLanguage();
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    serviceId: new URLSearchParams(location.search).get('service') || 'custom',
    preferredDate: '',
    budget: '',
    message: '',
    mpesaRef: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [id, setId] = useState('');
  useEffect(() => {
    if (selectedDate) setValues((v) => ({ ...v, preferredDate: selectedDate }));
  }, [selectedDate]);
  function change(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
  }
  function submit(e) {
    e.preventDefault();
    const next = {};
    if (!values.name.trim()) next.name = t('form.required');
    if (!/^\S+@\S+\.\S+$/.test(values.email)) next.email = t('form.emailError');
    if (values.message.trim().length < 10) next.message = t('form.messageError');
    setErrors(next);
    if (Object.keys(next).length) return;
    setStatus('loading');
    api
      .post('/enquiries', values)
      .then((d) => {
        setId(d.id);
        setStatus('success');
        setValues((v) => ({
          ...v,
          name: '',
          email: '',
          phone: '',
          budget: '',
          message: '',
          mpesaRef: '',
        }));
      })
      .catch(() => setStatus('error'));
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">{t('form.name')} *</label>
          <input id="name" name="name" value={values.name} onChange={change} required />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="email">{t('form.email')} *</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={change}
            required
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>
        <div className="field">
          <label htmlFor="phone">{t('form.phone')}</label>
          <input id="phone" name="phone" value={values.phone} onChange={change} />
        </div>
        <div className="field">
          <label htmlFor="serviceId">{t('form.service')}</label>
          <select id="serviceId" name="serviceId" value={values.serviceId} onChange={change}>
            <option value="custom">Custom</option>
            {services.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="preferredDate">{t('form.date')}</label>
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            value={values.preferredDate}
            onChange={(e) => {
              change(e);
              setSelectedDate(e.target.value);
            }}
          />
        </div>
        <div className="field">
          <label htmlFor="budget">{t('form.budget')}</label>
          <input id="budget" name="budget" value={values.budget} onChange={change} />
        </div>
        <div className="field full">
          <label htmlFor="message">{t('form.message')} *</label>
          <textarea id="message" name="message" value={values.message} onChange={change} required />
          {errors.message && <span className="field-error">{errors.message}</span>}
        </div>
        <div className="field full">
          <label htmlFor="mpesaRef">{t('form.mpesa')}</label>
          <input id="mpesaRef" name="mpesaRef" value={values.mpesaRef} onChange={change} />
          <small>{t('form.mpesaHelp')}</small>
        </div>
      </div>
      <button
        className="btn btn-primary"
        style={{ marginTop: 16, width: '100%' }}
        disabled={status === 'loading'}
      >
        {status === 'loading' ? 'Sending…' : t('buttons.send')}
      </button>
      <div aria-live="polite">
        {status === 'success' && (
          <div className="toast-status success">
            {t('contact.success')} · {id}
          </div>
        )}
        {status === 'error' && <div className="toast-status error">{t('contact.fallback')}</div>}
      </div>
    </form>
  );
}
