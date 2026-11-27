import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles, Mail } from 'lucide-react';
import { isValidEmail } from '@/lib/utils';
import { personalData } from '@/data/personal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [responseMsg, setResponseMsg] = useState('');

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject line is required.';
    } else if (formData.subject.trim().length < 3) {
      newErrors.subject = 'Subject should be at least 3 characters.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setResponseMsg('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setResponseMsg(data.message || 'Thank you! Your message has been sent successfully.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setResponseMsg(data.message || 'Unable to deliver message at this time.');
      }
    } catch (err) {
      // In standalone client preview where backend isn't active, provide helpful fallback
      setStatus('error');
      setResponseMsg('Server endpoint is currently offline. You can also reach out directly via email.');
    }
  };

  return (
    <div className="rounded-2xl bg-card-bg/85 border border-white/10 p-6 sm:p-8 relative">
      <h3 className="text-xl sm:text-2xl font-bold text-primary-text mb-2">
        Send a Direct Message
      </h3>
      <p className="text-sm text-secondary-text mb-6">
        Fill out the form below and I will respond to your inquiry promptly.
      </p>

      {/* Success Banner */}
      {status === 'success' && (
        <div className="mb-6 p-4 rounded-xl bg-highlight/10 border border-highlight/30 text-highlight flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold">Message Delivered!</p>
            <p className="text-xs text-slate-300 mt-1">{responseMsg}</p>
          </div>
        </div>
      )}

      {/* Error / Fallback Banner */}
      {status === 'error' && (
        <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-200 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-400" />
          <div className="text-xs space-y-2">
            <p className="font-semibold text-red-300">{responseMsg}</p>
            <p className="text-slate-400">
              Quick alternative: You can open your default email client:
            </p>
            <a
              href={`mailto:${personalData.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(formData.message || '')}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/20 text-red-100 hover:bg-red-500/30 transition-colors font-mono"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Launch Mailto Client</span>
            </a>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Row 1: Name and Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="name" className="block text-xs font-mono text-slate-300 mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={status === 'loading'}
              placeholder="e.g. Sarah Connor"
              className={`w-full px-4 py-2.5 rounded-xl bg-secondary-bg/80 border text-sm text-primary-text placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-colors ${
                errors.name ? 'border-red-500/80 focus:ring-red-500' : 'border-white/10 hover:border-white/20'
              }`}
            />
            {errors.name && (
              <span className="text-[11px] font-mono text-red-400 mt-1 block">
                {errors.name}
              </span>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-mono text-slate-300 mb-1.5">
              Your Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              disabled={status === 'loading'}
              placeholder="e.g. sarah@example.com"
              className={`w-full px-4 py-2.5 rounded-xl bg-secondary-bg/80 border text-sm text-primary-text placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-colors ${
                errors.email ? 'border-red-500/80 focus:ring-red-500' : 'border-white/10 hover:border-white/20'
              }`}
            />
            {errors.email && (
              <span className="text-[11px] font-mono text-red-400 mt-1 block">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        {/* Row 2: Subject */}
        <div>
          <label htmlFor="subject" className="block text-xs font-mono text-slate-300 mb-1.5">
            Subject Line *
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            disabled={status === 'loading'}
            placeholder="e.g. Software Engineer Opportunity / AI Project"
            className={`w-full px-4 py-2.5 rounded-xl bg-secondary-bg/80 border text-sm text-primary-text placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-colors ${
              errors.subject ? 'border-red-500/80 focus:ring-red-500' : 'border-white/10 hover:border-white/20'
            }`}
          />
          {errors.subject && (
            <span className="text-[11px] font-mono text-red-400 mt-1 block">
              {errors.subject}
            </span>
          )}
        </div>

        {/* Row 3: Message */}
        <div>
          <label htmlFor="message" className="block text-xs font-mono text-slate-300 mb-1.5">
            Your Message *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={formData.message}
            onChange={handleChange}
            disabled={status === 'loading'}
            placeholder="Write your message, project scope, or opportunity details here..."
            className={`w-full px-4 py-3 rounded-xl bg-secondary-bg/80 border text-sm text-primary-text placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-accent transition-colors resize-none ${
              errors.message ? 'border-red-500/80 focus:ring-red-500' : 'border-white/10 hover:border-white/20'
            }`}
          />
          {errors.message && (
            <span className="text-[11px] font-mono text-red-400 mt-1 block">
              {errors.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-primary-accent via-secondary-accent to-highlight text-background font-semibold text-sm tracking-wide transition-all duration-300 hover:opacity-95 shadow-lg shadow-primary-accent/20 hover:shadow-primary-accent/35 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Transmitting Message...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
