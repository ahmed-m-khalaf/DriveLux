import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-secondary border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <motion.div {...fadeUp(0)} className="md:col-span-1">
            <Link to="/" className="text-2xl font-bold font-heading tracking-wider group inline-block mb-4">
              <span className="text-primary group-hover:brightness-125 transition-all duration-300">Drive</span>
              <span className="text-white">Lux</span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-5">
              Premium luxury car rental experience. Drive the car of your dreams today.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { icon: FiInstagram, label: 'Instagram' },
                { icon: FiTwitter, label: 'Twitter' },
                { icon: FiFacebook, label: 'Facebook' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-dark border border-white/10 flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary/40 transition-all duration-300 hover:scale-110"
                >
                  <Icon size={16} />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div {...fadeUp(0.1)}>
            <h3 className="text-white font-semibold font-heading mb-5 text-sm uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2.5">
              {['Fleet', 'Compare', 'Wishlist', 'About', 'Contact', 'Dashboard'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase()}`}
                    className="text-text-secondary text-sm hover:text-primary transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/0 group-hover:bg-primary transition-all duration-300" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div {...fadeUp(0.2)}>
            <h3 className="text-white font-semibold font-heading mb-5 text-sm uppercase tracking-widest">Services</h3>
            <ul className="space-y-2.5">
              {['Luxury Sedans', 'Sports Cars', 'SUVs', 'Convertibles', 'VIP Service', 'Airport Pickup'].map((s) => (
                <li key={s}>
                  <span className="text-text-secondary text-sm flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-primary/40" />
                    {s}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div {...fadeUp(0.3)}>
            <h3 className="text-white font-semibold font-heading mb-5 text-sm uppercase tracking-widest">Contact</h3>
            <ul className="space-y-3">
              {[
                { icon: FiMail, text: 'contact@drivelux.com' },
                { icon: FiPhone, text: '+1 (555) 123-4567' },
                { icon: FiMapPin, text: '123 Luxury Ave, Beverly Hills, CA' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-2.5 text-text-secondary text-sm">
                  <Icon className="text-primary mt-0.5 shrink-0" size={15} />
                  {text}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          {...fadeUp(0.4)}
          className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-text-secondary text-sm"
        >
          <span>© {currentYear} DriveLux. All rights reserved.</span>
          <span className="text-xs">Crafted with ❤️ for luxury lovers</span>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
