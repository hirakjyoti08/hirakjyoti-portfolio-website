import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Mail, Send, CheckCircle, AlertCircle, Loader2, MapPin, Phone, GitBranch, GitFork, MessageSquare, X, Video, Terminal } from 'lucide-react';
import { socialLinks } from '../data/social';
import { cn } from '../utils/utils';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Badge from '../components/ui/Badge';
import { useMediaQuery } from '../hooks/useMediaQuery';

const iconMap = {
  GitBranch,
  GitFork,
  Mail,
  Youtube: Video,
  Terminal,
};

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

function FloatingBlob({ style, className }) {
  return (
    <motion.div
      className={cn('absolute rounded-full blur-3xl opacity-30', className)}
      animate={{ 
        x: [0, 30, -20, 0], 
        y: [0, -20, 30, 0],
        scale: [1, 1.1, 0.9, 1]
      }}
      transition={{ duration: 20, ease: 'linear', repeat: Infinity }}
      style={style}
    />
  );
}

export default function Contact() {
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [toast, setToast] = useState(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
  });
  
  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 5000);
  };
  
  const onSubmit = async (data) => {
    setSubmitStatus('submitting');
    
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
            to_email: 'work.hirakk@gmail.com',
          },
        }),
      });
      
      if (response.ok) {
        setSubmitStatus('success');
        reset();
        showToast('success', 'Message sent successfully! I\'ll get back to you soon.');
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      setSubmitStatus('error');
      showToast('error', 'Failed to send message. Please try again or email me directly.');
    }
  };
  
  return (
    <>
      <Helmet>
        <title>Contact | Hirakjyoti Talukdar</title>
        <meta name="description" content="Get in touch with Hirakjyoti Talukdar - M.Tech CSE Student | AI/ML & Distributed Systems Enthusiast" />
      </Helmet>
      
      <section className="min-h-screen bg-white dark:bg-dark-950 pt-32 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
        {!isMobile && (
          <>
            <FloatingBlob style={{ top: '10%', left: '5%', width: '400px', height: '400px', background: 'linear-gradient(135deg, #0ea5e9, #a855f7)' }} />
            <FloatingBlob style={{ bottom: '15%', right: '8%', width: '300px', height: '300px', background: 'linear-gradient(135deg, #a855f7, #ec4899)' }} />
            <FloatingBlob style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '500px', height: '500px', background: 'linear-gradient(135deg, #0ea5e9, #a855f7)', opacity: 0.05 }} className="rounded-full" />
          </>
        )}
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-12 sm:mb-16"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-dark-900 dark:text-dark-100 mb-4">Get In Touch</h1>
            <p className="text-base sm:text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
              Have a project in mind or just want to say hello? I'd love to hear from you. 
              Fill out the form or reach out through any of the channels below.
            </p>
          </motion.div>
          
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 space-y-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 p-5 sm:p-6"
              >
                <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-5 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Contact Information
                </h3>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                      <Mail className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-dark-500 dark:text-dark-400">Email</p>
                      <a href="mailto:work.hirakk@gmail.com" className="text-dark-900 dark:text-dark-100 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                        work.hirakk@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400">
                      <MapPin className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-dark-500 dark:text-dark-400">Location</p>
                      <p className="text-dark-900 dark:text-dark-100">New Delhi, India</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 p-5 sm:p-6"
              >
                <h3 className="font-semibold text-dark-900 dark:text-dark-100 mb-4 flex items-center gap-2">
                  <GitBranch className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                  Social Links
                </h3>
                <div className="space-y-2">
                  {socialLinks.map((social) => {
                const Icon = iconMap[social.icon];
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      'flex items-center gap-4 p-3 rounded-xl bg-dark-50 dark:bg-dark-800',
                      'hover:bg-primary-50 dark:hover:bg-primary-900/20',
                      'transition-colors group min-h-[44px]'
                    )}
                    aria-label={social.label}
                  >
                    <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform">
                      {Icon && <Icon className="w-5 h-5" />}
                    </div>
                    <span className="font-medium text-dark-900 dark:text-dark-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                      {social.name}
                    </span>
                  </a>
                );
              })}
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-2xl p-5 sm:p-6 text-white"
              >
                <h3 className="font-semibold text-lg mb-2">Prefer Email?</h3>
                <p className="text-primary-100 mb-4">
                  Feel free to reach out directly at <a href="mailto:work.hirakk@gmail.com" className="underline hover:text-white">work.hirakk@gmail.com</a>
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="border-white/30 text-white hover:bg-white/10">Open to Work</Badge>
                  <Badge variant="outline" className="border-white/30 text-white hover:bg-white/10">Freelance</Badge>
                  <Badge variant="outline" className="border-white/30 text-white hover:bg-white/10">Collaboration</Badge>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <div className="bg-white dark:bg-dark-900 rounded-2xl border border-dark-200 dark:border-dark-800 p-5 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-bold text-dark-900 dark:text-dark-100 mb-6">Send a Message</h2>
                
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Input
                      label="Name"
                      placeholder="John Doe"
                      error={errors.name?.message}
                      {...register('name')}
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="john@example.com"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>
                  
                  <Input
                    label="Subject"
                    placeholder="Project Inquiry"
                    error={errors.subject?.message}
                    {...register('subject')}
                  />
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-dark-700 dark:text-dark-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      placeholder="Tell me about your project, ideas, or just say hi..."
                      className={cn(
                        'w-full px-4 py-3 rounded-lg border bg-white dark:bg-dark-800',
                        'text-dark-900 dark:text-dark-100 placeholder-dark-400 dark:placeholder-dark-500',
                        'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                        'transition-all duration-200 resize-y min-h-[100px] sm:min-h-[120px]',
                        errors.message ? 'border-red-500 focus:ring-red-500' : 'border-dark-300 dark:border-dark-700'
                      )}
                      {...register('message')}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-sm text-red-600 dark:text-red-400" role="alert">
                        {errors.message.message}
                      </p>
                    )}
                  </div>
                  
                  <Button
                    type="submit"
                    size="lg"
                    fullWidth
                    leftIcon={<Send className="w-5 h-5" />}
                    loading={isSubmitting || submitStatus === 'submitting'}
                    disabled={isSubmitting || submitStatus === 'submitting'}
                  >
                    {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                  </Button>
                  
                  {submitStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                    >
                      <div className="flex items-center gap-3 text-green-700 dark:text-green-400">
                        <CheckCircle className="w-5 h-5 flex-shrink-0" />
                        <p className="font-medium">Message sent successfully!</p>
                      </div>
                    </motion.div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                    >
                      <div className="flex items-center gap-3 text-red-700 dark:text-red-400">
                        <AlertCircle className="w-5 h-5 flex-shrink-0" />
                        <p className="font-medium">Failed to send message. Please try again.</p>
                      </div>
                    </motion.div>
                  )}
                </form>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, x: 300, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 300, scale: 0.95 }}
              className={cn(
                'fixed bottom-6 right-6 z-50 px-6 py-4 rounded-xl shadow-lg max-w-sm',
                'flex items-start gap-3',
                toast.type === 'success'
                  ? 'bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-800 dark:text-green-300'
                  : 'bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-300'
              )}
            >
              <div className="flex-1">
                <p className="font-medium">{toast.type === 'success' ? 'Success!' : 'Error'}</p>
                <p className="text-sm mt-0.5">{toast.message}</p>
              </div>
              <button
                onClick={() => setToast(null)}
                className="text-current opacity-50 hover:opacity-100 transition-opacity min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Dismiss"
              >
                <X className="w-5 h-5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </>
  );
}