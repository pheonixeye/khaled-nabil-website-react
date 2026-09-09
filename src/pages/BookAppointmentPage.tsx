import { useState } from 'react';
import { useLocale } from '../contexts/LocaleContext';
import { submitAppointment, useBranches, useServices } from '../hooks/usePocketBase';
import type { TranslationKey } from '../i18n/en';
import './BookAppointmentPage.css';

const serviceOptions = [
  'hair_transplant',
  'fue',
  'fut',
  'prp',
  'rhinoplasty',
  'facelift',
  'botox',
] as const;

export default function BookAppointmentPage() {
  const { t, localizedField } = useLocale();
  const { branches } = useBranches();
  const { services } = useServices();

  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    preferred_date: '',
    service: '',
    branch: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const validate = (): boolean => {
    const errs: Record<string, string> = {};

    if (!form.full_name.trim()) errs.full_name = t('form_required');
    if (!form.email.trim()) {
      errs.email = t('form_required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = t('form_invalid_email');
    }
    if (!form.phone.trim()) errs.phone = t('form_required');
    if (!form.service) errs.service = t('form_required');

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    try {
      await submitAppointment({
        full_name: form.full_name,
        email: form.email,
        phone: form.phone,
        preferred_date: form.preferred_date || undefined,
        service: form.service,
        branch: form.branch || undefined,
        message: form.message || undefined,
      });
      setStatus('success');
      setForm({ full_name: '', email: '', phone: '', preferred_date: '', service: '', branch: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const updateField = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  return (
    <div className="book-page container">
      <div className="book-page-inner">
        <div className="section-header">
          <h1>{t('book_title')}</h1>
          <p>{t('book_subtitle')}</p>
        </div>

        <form className="book-form" onSubmit={handleSubmit} noValidate>
          {status === 'success' && (
            <div className="form-success-message">{t('form_success')}</div>
          )}
          {status === 'error' && (
            <div className="form-error-message">{t('form_error')}</div>
          )}

          <div className="book-form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="full_name">{t('form_name')} *</label>
              <input
                id="full_name"
                className="form-input"
                type="text"
                value={form.full_name}
                onChange={e => updateField('full_name', e.target.value)}
              />
              {errors.full_name && <div className="form-error">{errors.full_name}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">{t('form_email')} *</label>
              <input
                id="email"
                className="form-input"
                type="email"
                value={form.email}
                onChange={e => updateField('email', e.target.value)}
              />
              {errors.email && <div className="form-error">{errors.email}</div>}
            </div>
          </div>

          <div className="book-form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="phone">{t('form_phone')} *</label>
              <input
                id="phone"
                className="form-input"
                type="tel"
                value={form.phone}
                onChange={e => updateField('phone', e.target.value)}
              />
              {errors.phone && <div className="form-error">{errors.phone}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="preferred_date">{t('form_date')}</label>
              <input
                id="preferred_date"
                className="form-input"
                type="date"
                value={form.preferred_date}
                onChange={e => updateField('preferred_date', e.target.value)}
              />
            </div>
          </div>

          <div className="book-form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="service">{t('form_service')} *</label>
              <select
                id="service"
                className="form-select"
                value={form.service}
                onChange={e => updateField('service', e.target.value)}
              >
                <option value="">{t('form_service')}</option>
                {services.length > 0
                  ? services.map(s => (
                      <option key={s.id} value={s.key || s.id}>
                        {s[localizedField('title')] || s.title_en || (s.key ? t(`service_${s.key}` as TranslationKey) : s.id)}
                      </option>
                    ))
                  : serviceOptions.map(key => (
                      <option key={key} value={key}>
                        {t(`service_${key}` as TranslationKey)}
                      </option>
                    ))}
              </select>
              {errors.service && <div className="form-error">{errors.service}</div>}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="branch">{t('form_branch')}</label>
              <select
                id="branch"
                className="form-select"
                value={form.branch}
                onChange={e => updateField('branch', e.target.value)}
              >
                <option value="">{t('form_branch')}</option>
                {branches.map(b => (
                  <option key={b.id} value={b[localizedField('name')] || b['name_en']}>
                    {b[localizedField('name')] || b['name_en']}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="message">{t('form_message')}</label>
            <textarea
              id="message"
              className="form-textarea"
              rows={4}
              value={form.message}
              onChange={e => updateField('message', e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={status === 'submitting'}
            style={{ width: '100%' }}
          >
            {status === 'submitting' ? t('form_submitting') : t('form_submit')}
          </button>
        </form>
      </div>
    </div>
  );
}
