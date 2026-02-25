import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import {
  FiShield,
  FiClock,
  FiStar,
  FiHeadphones,
  FiTarget,
  FiEye,
  FiHeart,
  FiAward,
  FiUsers,
  FiTruck,
} from 'react-icons/fi';

// ── Animation helpers ────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

// ── Data ─────────────────────────────────────────────────────────────────────
const values = [
  { icon: FiShield, title: 'Safety First', desc: 'Every vehicle undergoes rigorous safety inspections before each rental.' },
  { icon: FiStar, title: 'Premium Quality', desc: 'Only the finest luxury vehicles make it into our curated fleet.' },
  { icon: FiHeart, title: 'Client Focused', desc: 'Your satisfaction drives every decision we make as a company.' },
  { icon: FiAward, title: 'Excellence', desc: 'Award-winning service recognized by industry leaders worldwide.' },
];

const stats = [
  { value: '50+', label: 'Premium Vehicles' },
  { value: '1,200+', label: 'Happy Clients' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '15+', label: 'Years Experience' },
];

const features = [
  { icon: FiTruck, title: 'Premium Fleet', desc: 'From elegant sedans to powerful SUVs, our collection features the world\'s most prestigious automotive brands.' },
  { icon: FiClock, title: '24/7 Service', desc: 'Our dedicated team is available around the clock to ensure your rental experience is seamless and stress-free.' },
  { icon: FiShield, title: 'Full Insurance', desc: 'Every rental comes with comprehensive insurance coverage, giving you complete peace of mind on the road.' },
  { icon: FiHeadphones, title: 'VIP Experience', desc: 'Enjoy personalized concierge services, doorstep delivery, and white-glove treatment with every booking.' },
];

// ═════════════════════════════════════════════════════════════════════════════
const About = () => {
  return (
    <div className="min-h-[70vh]">

      {/* ===== HERO ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-20">
        <motion.div {...fadeUp()} className="text-center max-w-3xl mx-auto">
          <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">About Us</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-heading mb-6">
            Redefining <span className="text-primary">Luxury</span> Car Rental
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed">
            At DriveLux, we believe that every journey deserves to be extraordinary.
            Since our founding, we've been dedicated to providing an unparalleled luxury
            car rental experience that exceeds expectations at every turn.
          </p>
        </motion.div>
      </section>

      {/* ===== MISSION & VISION ===== */}
      <section className="bg-dark-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              {...fadeUp(0.1)}
              className="bg-dark rounded-2xl p-8 border border-white/5 hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <FiTarget className="text-primary" size={26} />
              </div>
              <h3 className="text-white text-2xl font-bold font-heading mb-3">Our Mission</h3>
              <p className="text-text-secondary leading-relaxed">
                To deliver a premium rental experience that combines world-class vehicles
                with exceptional service, making luxury accessible and every drive
                memorable.
              </p>
            </motion.div>

            <motion.div
              {...fadeUp(0.2)}
              className="bg-dark rounded-2xl p-8 border border-white/5 hover:border-primary/20 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <FiEye className="text-primary" size={26} />
              </div>
              <h3 className="text-white text-2xl font-bold font-heading mb-3">Our Vision</h3>
              <p className="text-text-secondary leading-relaxed">
                To become the world's most trusted luxury car rental brand — where
                innovation, elegance, and a passion for excellence drive everything
                we do.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp()}
            className="bg-dark-secondary/80 backdrop-blur-xl border border-white/10 rounded-2xl py-10 px-4 sm:px-8 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8"
          >
            {stats.map((s, i) => (
              <motion.div key={s.label} {...fadeUp(i * 0.1)} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold font-heading text-primary">{s.value}</p>
                <p className="text-text-secondary text-sm mt-2 font-medium">{s.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">What We Offer</p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading">
              Why Choose <span className="text-primary">DriveLux</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, i) => (
              <motion.div
                key={item.title}
                {...fadeUp(i * 0.1)}
                className="group bg-dark-secondary rounded-2xl p-8 border border-white/5 hover:border-primary/30 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 mx-auto mb-5 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 group-hover:shadow-[0_0_25px_rgba(212,175,55,0.2)] transition-all duration-300">
                  <item.icon className="text-primary" size={24} />
                </div>
                <h3 className="text-white text-lg font-bold font-heading mb-2">{item.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== VALUES ===== */}
      <section className="bg-dark-secondary py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <p className="text-primary text-sm font-semibold tracking-[0.25em] uppercase mb-3">What Drives Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold font-heading">
              Our Core <span className="text-primary">Values</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp(i * 0.1)}
                className="group text-center"
              >
                <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-dark border-2 border-white/10 group-hover:border-primary/40 flex items-center justify-center transition-all duration-300">
                  <v.icon className="text-primary" size={28} />
                </div>
                <h3 className="text-white text-lg font-bold font-heading mb-2">{v.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TEAM CTA ===== */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            {...fadeUp()}
            className="relative overflow-hidden rounded-2xl bg-dark-secondary border border-white/5"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent" />
            <div className="relative p-10 sm:p-14 text-center">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <FiUsers className="text-primary" size={28} />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
                Join the <span className="text-primary">DriveLux</span> Family
              </h2>
              <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
                Experience the difference that true luxury makes. Browse our fleet and
                start your extraordinary journey today.
              </p>
              <a
                href="/fleet"
                className="inline-flex items-center gap-3 bg-primary hover:bg-primary-hover text-dark px-10 py-4 rounded-xl font-bold text-lg tracking-wide transition-all duration-300 hover:shadow-[0_5px_40px_rgba(212,175,55,0.4)] hover:scale-105 active:scale-95"
              >
                Explore Our Fleet
              </a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default About;
