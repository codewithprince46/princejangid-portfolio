'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { contactFormSchema, type ContactFormValues } from '@/lib/validations';

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState<string>('');
  const [honeypot, setHoneypot] = useState<string>('');
  const submittingRef = useRef(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (submittingRef.current) return;
    submittingRef.current = true;
    setStatus('idle');
    setServerMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: honeypot }),
      });

      const data = await response.json();

      if (!response.ok) {
        setStatus('error');
        setServerMessage(
          data.error || 'Something went wrong while sending your message.'
        );
        return;
      }

      setStatus('success');
      setServerMessage(
        data.message ||
          'Thank you! Your message has been delivered to princejangid4664@gmail.com.'
      );
      reset();
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error. Please check your connection and try again.'
      );
    } finally {
      submittingRef.current = false;
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="glass-card space-y-5 rounded-2xl p-6 sm:p-8"
    >
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-sm font-medium text-zinc-200"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            placeholder="Your full name"
            {...register('name')}
            className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-sm font-medium text-zinc-200"
          >
            Email Address
          </label>
          <input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            {...register('email')}
            className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-2 block text-sm font-medium text-zinc-200"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          placeholder="Website redesign, SaaS UI/UX, or Full-stack build"
          {...register('subject')}
          className="w-full rounded-xl border border-white/10 bg-[#09090D]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20"
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.subject.message}</p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-sm font-medium text-zinc-200"
        >
          Project Description
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="Tell me about your goals, timeline, and what we're building together..."
          {...register('message')}
          className="w-full resize-y rounded-xl border border-white/10 bg-[#09090D]/80 px-4 py-3 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-purple-400/60 focus:ring-2 focus:ring-purple-500/20"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>
        )}
      </div>

      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-200"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <span>{serverMessage}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          <span>{serverMessage}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending to Gmail...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Message</span>
          </>
        )}
      </button>
    </form>
  );
}
