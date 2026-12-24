import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { GENERATED_IMAGES, OFFICE_LOCATIONS } from '../data/siteData';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/PageHero';

interface FormState {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get('subject') || '';

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    subject: initialSubject,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialSubject) {
      setForm((prev) => ({ ...prev, subject: initialSubject }));
    }
  }, [initialSubject]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your business email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.company.trim()) next.company = 'Please enter your organization name.';
    if (!form.subject.trim()) next.subject = 'Please specify a subject.';
    if (form.message.trim().length < 15) {
      next.message = 'Please enter at least 15 characters describing your inquiry.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const inputBase = (hasError: boolean) =>
    `w-full bg-white border px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:border-[#0F62FE] ${
      hasError ? 'border-red-600' : 'border-[#DCE2EC] hover:border-slate-400'
    }`;

  return (
    <div className="bg-white pt-[64px] lg:pt-[72px]">
      <PageHero
        eyebrow="Contact Us"
        title="Connect With Our Experts"
        subtitle="Reach our Smart Manufacturing, Excellence Center Unit, Cloud, and Industry teams across Noida, Bengaluru, and Mumbai."
        image={GENERATED_IMAGES.solDigitalBusiness}
        imageAlt="NEC India executive advisory team meeting inside a modern boardroom"
        compact
      />

      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Contact Us' },
        ]}
      />

      <section className="py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1F4D] mb-4">
              India Offices & Delivery Hubs
            </h2>
            <p className="text-[15px] text-slate-600 leading-[1.7] mb-8">
              Contact details below are illustrative demonstration entries for this corporate website showcase.
            </p>
            <div className="divide-y divide-[#DCE2EC] border-y border-[#DCE2EC]">
              {OFFICE_LOCATIONS.map((office) => (
                <div key={office.city} className="py-5 space-y-2">
                  <h3 className="text-sm font-semibold text-[#0B1F4D]">
                    {office.city}
                  </h3>
                  <p className="flex items-start gap-2.5 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                    <span>{office.address}</span>
                  </p>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5 text-xs text-slate-600 pt-1">
                    <span className="inline-flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      {office.phone}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {office.email}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F4F6F9] border border-[#DCE2EC] p-7 sm:p-10">
            {submitted ? (
              <div className="py-8" role="status" aria-live="polite">
                <CheckCircle2 className="w-10 h-10 text-[#0F62FE] mb-4" />
                <h3 className="font-display text-2xl font-semibold text-[#0B1F4D] mb-3">
                  Inquiry Validated (Frontend Demonstration)
                </h3>
                <p className="text-[15px] text-slate-600 leading-relaxed mb-4">
                  Thank you, <strong className="text-slate-900">{form.name}</strong>. Your message regarding <strong className="text-slate-900">{form.subject}</strong> has been validated locally in your browser.
                </p>
                <p className="text-xs text-slate-600 bg-white border border-[#DCE2EC] px-4 py-3 mb-6">
                  Demonstration notice: No data is sent to a backend server in this showcase.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ name: '', email: '', company: '', subject: '', message: '' });
                    setSubmitted(false);
                  }}
                  className="bg-[#0B1F4D] hover:bg-[#003594] text-white text-sm font-semibold px-6 py-3 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#DCE2EC]">
                  <h3 className="font-display text-xl font-semibold text-[#0B1F4D]">
                    Company Inquiry Form
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    Frontend validation demonstration — entries remain in your browser and are not transmitted to a server.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Ananya Sharma"
                      className={inputBase(Boolean(errors.name))}
                    />
                    {errors.name && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold text-slate-700 mb-2">
                      Business Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="name@company.com"
                      className={inputBase(Boolean(errors.email))}
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-company" className="block text-xs font-semibold text-slate-700 mb-2">
                      Company / Organization *
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      value={form.company}
                      onChange={(e) => handleChange('company', e.target.value)}
                      placeholder="Organization name"
                      className={inputBase(Boolean(errors.company))}
                    />
                    {errors.company && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.company}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-subject" className="block text-xs font-semibold text-slate-700 mb-2">
                      Subject *
                    </label>
                    <input
                      id="c-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Inquiry topic"
                      className={inputBase(Boolean(errors.subject))}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {errors.subject}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs font-semibold text-slate-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Share your objectives, sector, or technical requirements..."
                    className={`${inputBase(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="bg-[#0F62FE] hover:bg-[#0353E9] text-white text-sm font-semibold px-7 py-3.5 transition-colors"
                  >
                    Submit Inquiry
                  </button>
                  <span className="text-xs text-slate-500">All fields marked * are required.</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
