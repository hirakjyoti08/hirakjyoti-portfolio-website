import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Helmet } from 'react-helmet-async';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from 'lucide-react';
import { socialLinks } from '../data/social';
import Input from '../components/ui/Input';

const email = socialLinks.find(link => link.name === 'Email').url.slice(7);

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

export default function Contact() {
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState('');
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(contactSchema),
  });

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied('Copied');
    } catch {
      setCopied('Select the email address to copy it manually.');
    }
  }

  async function onSubmit(data) {
    setStatus('idle');
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          service_id: import.meta.env.VITE_EMAILJS_SERVICE_ID,
          template_id: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          user_id: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: data.name,
            from_email: data.email,
            subject: data.subject,
            message: data.message,
            to_email: email,
          },
        }),
      });


      if (!response.ok) throw new Error('Unable to send');
      reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  return (
    <section className="wrap chapter contact-page">
      <Helmet>
        <title>Contact | Hirakjyoti Talukdar</title>
        <meta name="description" content="Contact Hirakjyoti Talukdar about engineering roles, internships and research collaborations." />
      </Helmet>
      <div className="contact-info">
        <p className="availability">Open to opportunities</p>
        <h1>Get in touch<span>.</span></h1>
        <p className="summary">Have a research idea, project or role in mind? Send me a message or email me directly.</p>
        <div className="email-line">
          <a href={'mailto:' + email}><Mail size={19} /> {email}</a>
          <button className="icon-btn" aria-label="Copy email address" title="Copy email address" onClick={copyAddress}>
            {copied === 'Copied' ? <Check size={17} /> : <Copy size={17} />}
          </button>
        </div>
        <span className="copy-feedback" role="status">{copied}</span>
        <p className="place"><MapPin size={19} /> New Delhi, India</p>
        <div className="cv-links">
          {socialLinks.filter(link => link.name !== 'Email').map(({ name, url }) =>
            <a key={name} href={url} target="_blank" rel="noreferrer">{name} <ArrowUpRight size={16} /></a>
          )}
        </div>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} onChange={() => setStatus('idle')} noValidate>
        <h2>Send a message</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <Input label="Name" autoComplete="name" placeholder="Your name" error={errors.name?.message} {...register('name')} />
          <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email?.message} {...register('email')} />
        </div>
        <Input label="Subject" placeholder="What’s this about?" error={errors.subject?.message} {...register('subject')} />
        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-1.5">Message</label>
          <textarea id="message" rows={5} placeholder="Tell me more…" aria-invalid={!!errors.message}
            aria-describedby="message-feedback" {...register('message')} />
          <p className="text-sm" id="message-feedback" role="status">
            {errors.message?.message || 'At least 20 characters'}
          </p>
        </div>
        <button type="submit" className="action primary" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'} <Send />
        </button>
        {status === 'success' && <p role="status">Message sent successfully!</p>}
        {status === 'error' && <p role="alert">Your message couldn’t be sent. Please try again or email me directly.</p>}
      </form>
    </section>
  );
}
