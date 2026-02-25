import { useState } from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import toast from 'react-hot-toast';
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiSend,
  FiUser,
  FiMessageSquare,
  FiAlertCircle,
} from 'react-icons/fi';

// ── Animation helper ─────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

// ── Contact info data ────────────────────────────────────────────────────────
const contactInfo = [
  {
    icon: FiMapPin,
    title: 'Visit Us',
    lines: ['123 Luxury Ave', 'Beverly Hills, CA 90210'],
  },
  {
    icon: FiPhone,
    title: 'Call Us',
    lines: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
  },
  {
    icon: FiMail,
    title: 'Email Us',
    lines: ['contact@drivelux.com', 'support@drivelux.com'],
  },
  {
    icon: FiClock,
    title: 'Working Hours',
    lines: ['Mon – Fri: 9AM – 8PM', 'Sat – Sun: 10AM – 6PM'],
  },
];

// ── Initial form ─────────────────────────────────────────────────────────────
const INITIAL = { name: '', email: '', subject: '', message: '' };

// ── Form Field ───────────────────────────────────────────────────────────────
const FormField = ({ label, icon: Icon, error, textarea, ...props }) => (
  <div className="space-y-2">
    <label className="block text-text-secondary text-sm font-medium uppercase tracking-wide">
      {label}
    </label>
    <div className="relative">
      {Icon && (
        <div className="absolute left-4 top-4 text-text-secondary pointer-events-none">
          <Icon size={16} />
        </div>
      )}
      {textarea ? (
        <textarea
          {...props}
          rows={5}
          className={`w-full bg-dark border rounded-xl px-4 py-3 text-white placeholder-text-secondary/50
            focus:outline-none focus:ring-2 resize-none transition-all duration-300
            ${Icon ? 'pl-11' : ''}
            ${error
              ? 'border-red-500/60 focus:ring-red-500/30'
              : 'border-white/10 focus:ring-primary/40 focus:border-primary/50 hover:border-white/20'
            }`}
        />
      ) : (
        <input
          {...props}
          className={`w-full bg-dark border rounded-xl px-4 py-3 text-white placeholder-text-secondary/50
            focus:outline-none focus:ring-2 transition-all duration-300
            ${Icon ? 'pl-11' : ''}
            ${error
              ? 'border-red-500/60 focus:ring-red-500/30'
              : 'border-white/10 focus:ring-primary/40 focus:border-primary/50 hover:border-white/20'
            }`}
        />
      )}
    </div>
    {error && (
      <motion.p
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-red-400 text-xs flex items-center gap-1"
      >
        <FiAlertCircle size={12} />
        {error}
      </motion.p>
    )}
  </div>
);

// ═════════════════════════════════════════════════════════════════════════════
const Contact = () => {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim()) {
      e.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Please enter a valid email';
    }
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);
    // Simulate sending
    await new Promise((r) => setTimeout(r, 1000));
    setSending(false);

    toast.success('Message sent! We\'ll get back to you soon. 📨', {
      style: {
        background: '#1A1A1A',
        color: '#D4AF37',
        border: '1px solid rgba(212,175,55,0.3)',
      },
    });
    setForm(INITIAL);
  };

  return (
    <div className="min-h-[70vh] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">

      {/* ===== HEADER ===== */}
      <motion.div {...fadeUp()} className="text-center max-w-2xl mx-auto mb-14">
        <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">Get In Touch</p>
        <h1 className="text-4xl sm:text-5xl font-bold font-heading mb-4">
          Contact <span className="text-primary">Us</span>
        </h1>
        <p className="text-text-secondary text-lg leading-relaxed">
          Have a question or need assistance? We'd love to hear from you.
          Reach out and our team will get back to you shortly.
        </p>
      </motion.div>

      {/* ===== CONTACT INFO CARDS ===== */}
      <motion.div {...fadeUp(0.1)} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {contactInfo.map((info, i) => (
          <motion.div
            key={info.title}
            {...fadeUp(i * 0.08)}
            className="group bg-dark-secondary border border-white/5 rounded-2xl p-6 hover:border-primary/20 transition-all duration-300 text-center"
          >
            <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300">
              <info.icon className="text-primary" size={22} />
            </div>
            <h3 className="text-white font-heading font-bold mb-2">{info.title}</h3>
            {info.lines.map((line) => (
              <p key={line} className="text-text-secondary text-sm">{line}</p>
            ))}
          </motion.div>
        ))}
      </motion.div>

      {/* ===== FORM SECTION ===== */}
      <motion.div {...fadeUp(0.2)} className="max-w-2xl mx-auto">
        <div className="bg-dark-secondary border border-white/5 rounded-2xl p-6 sm:p-8">
          <h2 className="text-white font-heading text-xl font-bold border-l-2 border-primary pl-3 mb-6">
            Send Us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField
                label="Full Name"
                icon={FiUser}
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                error={errors.name}
              />
              <FormField
                label="Email"
                icon={FiMail}
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                error={errors.email}
              />
            </div>

            <FormField
              label="Subject"
              icon={FiMessageSquare}
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="How can we help?"
              error={errors.subject}
            />

            <FormField
              label="Message"
              icon={FiMessageSquare}
              textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us more..."
              error={errors.message}
            />

            <button
              type="submit"
              disabled={sending}
              className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 ${sending
                  ? 'bg-dark text-text-secondary cursor-not-allowed border border-white/10'
                  : 'bg-primary hover:bg-primary-hover text-dark shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:scale-[1.01]'
                }`}
            >
              {sending ? (
                <>
                  <div className="w-5 h-5 border-2 border-text-secondary border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <FiSend size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </motion.div>

    </div>
  );
};

export default Contact;
