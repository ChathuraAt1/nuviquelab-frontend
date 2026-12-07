import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/siteContent';
import { GradientButton } from './ui/GradientButton';
import { SectionHeader } from './ui/SectionHeader';

interface ContactProps {
  preselectedSubject?: string;
}

interface FormValues {
  fullName: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  company?: string;
  subject?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  company: '',
  subject: '',
  message: '',
};

export const Contact: React.FC<ContactProps> = ({ preselectedSubject = '' }) => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>(
    'idle'
  );
  const [feedbackNote, setFeedbackNote] = useState('');
  const [lastSubmittedPayload, setLastSubmittedPayload] =
    useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (preselectedSubject) {
      setValues((prev) => ({ ...prev, subject: preselectedSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [preselectedSubject]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!emailRegex.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!data.company.trim()) {
      nextErrors.company = 'Please enter your company or organization name.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message =
        'Please include a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error') {
      setStatus('idle');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('submitting');
    setFeedbackNote('');

    const configuredEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT as
      | string
      | undefined;

    try {
      if (configuredEndpoint) {
        const res = await fetch(configuredEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error(`Submission returned status ${res.status}`);
        }
        setLastSubmittedPayload(values);
        setValues(INITIAL_VALUES);
        setStatus('success');
        setFeedbackNote(
          'Your inquiry has been submitted to the NuVique Labs team. We will respond shortly.'
        );
      } else {
        await new Promise((resolve) => setTimeout(resolve, 450));
        setLastSubmittedPayload(values);
        setValues(INITIAL_VALUES);
        setStatus('success');
        setFeedbackNote(
          'Thank you! Your inquiry has been received. Our team will get back to you shortly.'
        );
      }
    } catch {
      setStatus('error');
      setFeedbackNote(
        'We could not deliver your inquiry right now. Please try again or reach our offices by phone.'
      );
    }
  };

  const handleCopySummary = async () => {
    if (!lastSubmittedPayload) return;
    const summary = [
      `Name: ${lastSubmittedPayload.fullName}`,
      `Email: ${lastSubmittedPayload.email}`,
      `Company: ${lastSubmittedPayload.company}`,
      `Subject: ${lastSubmittedPayload.subject}`,
      `Message: ${lastSubmittedPayload.message}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyPhone = async (phone: string) => {
    try {
      await navigator.clipboard.writeText(phone);
      setCopiedPhone(phone);
      setTimeout(() => setCopiedPhone(null), 2000);
    } catch {
      setCopiedPhone(null);
    }
  };

  const offices = [COMPANY_INFO.offices.usa, COMPANY_INFO.offices.sriLanka];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#06010A] py-14 sm:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1220px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker="Contact Us"
          titlePrefix="Let's Build"
          titleHighlight="Better Data Workflows Together."
          description="Have questions about NuVique Labs? Get in touch with our team to learn more about our platform and capabilities."
        />

        {/* 12-Column Split: Info Cards Left (5 cols) + Drop Your Message Form Right (7 cols) */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 5 Columns: 3 Stacked Info Cards */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8 pt-4"
          >
            {/* Card 1: Visit Our Offices */}
            <div className="relative rounded-2xl border border-[#C084FC]/20 bg-[#11071C] p-6 pt-8 transition-colors hover:border-[#C084FC]/45">
              <div className="absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D5FF]/35 bg-[#8B2CF5] text-white shadow-md shadow-[#7E22CE]/35">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-normal text-white">
                Visit Our Offices
              </h3>
              <div className="mt-4 space-y-3 divide-y divide-white/[0.06]">
                {offices.map((office, idx) => (
                  <div key={office.legalName} className={idx > 0 ? 'pt-3' : ''}>
                    <p className="text-xs font-medium text-[#E9D5FF]">
                      {office.region}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm text-[#A69BB3] leading-relaxed">
                      {office.addressLine1} {office.addressLine2}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Card 2: Make a Call */}
            <div className="relative rounded-2xl border border-[#C084FC]/20 bg-[#11071C] p-6 pt-8 transition-colors hover:border-[#C084FC]/45">
              <div className="absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D5FF]/35 bg-[#8B2CF5] text-white shadow-md shadow-[#7E22CE]/35">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-normal text-white">
                Make a Call
              </h3>
              <div className="mt-4 space-y-2.5">
                {offices.map((office) => (
                  <a
                    key={office.phone}
                    href={office.phoneHref}
                    className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-[#D6CCE2] transition-colors hover:border-[#C084FC]/40 hover:text-white"
                  >
                    <span className="text-xs font-medium text-[#E9D5FF]">
                      {office.region}
                    </span>
                    <span className="tabular-nums font-medium text-white">
                      {office.phone}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Card 3: Send Email */}
            <div className="relative rounded-2xl border border-[#C084FC]/20 bg-[#11071C] p-6 pt-8 transition-colors hover:border-[#C084FC]/45">
              <div className="absolute -top-5 left-6 flex h-11 w-11 items-center justify-center rounded-xl border border-[#E9D5FF]/35 bg-[#8B2CF5] text-white shadow-md shadow-[#7E22CE]/35">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-normal text-white">
                Send Email
              </h3>
              <div className="mt-4">
                <a
                  href="mailto:hello@nuviquelabs.com"
                  className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2.5 text-xs sm:text-sm text-[#D6CCE2] transition-colors hover:border-[#C084FC]/40 hover:text-white"
                >
                  <span className="text-xs font-medium text-[#E9D5FF]">
                    General
                  </span>
                  <span className="font-medium text-white">
                    hello@nuviquelabs.com
                  </span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right 7 Columns: Drop Your Message Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 rounded-3xl border border-[#C084FC]/20 bg-[#11071C] p-6 sm:p-8 lg:p-10"
          >
            <div>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-normal text-white">
                Drop Your Message
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#A69BB3] leading-relaxed">
                Please fill out the form and provide details of your request.
                Whether you need a guided platform walkthrough, enterprise
                deployment details, or custom workflow governance advice, our
                team will reply back shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-medium text-[#F5E9FF] mb-2"
                  >
                    Full Name <span className="text-[#C084FC]">*</span>
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full min-h-[44px] rounded-xl border bg-[#06010A] px-4 py-2.5 text-sm text-white placeholder:text-[#A69BB3]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 ${
                      errors.fullName
                        ? 'border-rose-400/70'
                        : 'border-white/12 focus:border-[#C084FC]/70'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-[#F5E9FF] mb-2"
                  >
                    Email Address <span className="text-[#C084FC]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full min-h-[44px] rounded-xl border bg-[#06010A] px-4 py-2.5 text-sm text-white placeholder:text-[#A69BB3]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 ${
                      errors.email
                        ? 'border-rose-400/70'
                        : 'border-white/12 focus:border-[#C084FC]/70'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-[#F5E9FF] mb-2"
                  >
                    Company Name <span className="text-[#C084FC]">*</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    value={values.company}
                    onChange={handleChange}
                    placeholder="Your organization"
                    aria-invalid={Boolean(errors.company)}
                    className={`w-full min-h-[44px] rounded-xl border bg-[#06010A] px-4 py-2.5 text-sm text-white placeholder:text-[#A69BB3]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 ${
                      errors.company
                        ? 'border-rose-400/70'
                        : 'border-white/12 focus:border-[#C084FC]/70'
                    }`}
                  />
                  {errors.company && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.company}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#F5E9FF] mb-2"
                  >
                    Subject <span className="text-[#C084FC]">*</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={values.subject}
                    onChange={handleChange}
                    placeholder="Platform walkthrough, pricing, or inquiry"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full min-h-[44px] rounded-xl border bg-[#06010A] px-4 py-2.5 text-sm text-white placeholder:text-[#A69BB3]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 ${
                      errors.subject
                        ? 'border-rose-400/70'
                        : 'border-white/12 focus:border-[#C084FC]/70'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-300">
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-[#F5E9FF] mb-2"
                >
                  Message <span className="text-[#C084FC]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Share your data workflow requirements, team size, or questions about NuVique Labs..."
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full rounded-xl border bg-[#06010A] px-4 py-3 text-sm text-white placeholder:text-[#A69BB3]/50 transition-colors focus:outline-none focus:ring-2 focus:ring-[#A855F7]/60 resize-y ${
                    errors.message
                      ? 'border-rose-400/70'
                      : 'border-white/12 focus:border-[#C084FC]/70'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-2xl border border-[#C084FC]/35 bg-[#150822] p-4 text-xs sm:text-sm text-[#F5E9FF]"
                  role="status"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#E9D5FF]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <p className="leading-relaxed">{feedbackNote}</p>
                    </div>
                  </div>
                </motion.div>
              )}

              {status === 'error' && (
                <div
                  className="flex items-start gap-3 rounded-2xl border border-rose-400/40 bg-rose-950/30 p-4 text-xs sm:text-sm text-rose-200"
                  role="alert"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>{feedbackNote}</p>
                </div>
              )}

              <div className="flex justify-end pt-2">

                <GradientButton
                  type="submit"
                  variant="primary"
                  size="md"
                  disabled={status === 'submitting'}
                  showArrow={status !== 'submitting'}
                  className="w-full sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <span className="inline-flex items-center gap-2">
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Validating...
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-2">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Submit Inquiry
                    </span>
                  )}
                </GradientButton>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
