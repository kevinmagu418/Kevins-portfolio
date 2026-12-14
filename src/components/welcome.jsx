'use client';

import { motion } from 'framer-motion';
import ProfileCard, { scrollToContact } from './profileCard';

const revealVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: 'easeOut' },
  }),
};

const facts = [
  { label: 'Based in', value: 'Nairobi, Kenya' },
  { label: 'Studied', value: 'BSc Applied Computer Science, Egerton University (High Honours)' },
  { label: 'Most recently', value: 'Software Engineering Intern, Lish AI Labs' },
];

const scrollToProducts = () => {
  const el = document.getElementById('products');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#products');
  }
};

export default function Welcome() {
  return (
    <section
      id="welcome"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center px-6 pt-28 pb-14 sm:pt-36 sm:pb-16 md:pt-[148px] md:pb-16 gap-10 lg:gap-16 max-w-6xl mx-auto"
    >
      {/* Text Column */}
      <motion.div
        className="flex-1 max-w-xl"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        <motion.p className="type-eyebrow mb-3" variants={revealVariants} custom={0}>
          Full-Stack Software Engineer · Product Builder
        </motion.p>

        <motion.h1 className="type-h1" variants={revealVariants} custom={0.1}>
          Hi, I&rsquo;m Kevin Magu Kiragu.
        </motion.h1>

        <motion.p className="type-lead mt-4 opacity-90" variants={revealVariants} custom={0.2}>
          I build web and mobile products from the first sketch to the live release, usually ones
          that use AI to solve a real, everyday problem.
        </motion.p>

        <motion.dl
          className="mt-7 grid gap-2.5 border-l-2 border-[var(--button)]/40 pl-4"
          variants={revealVariants}
          custom={0.3}
        >
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col sm:flex-row sm:gap-3">
              <dt className="type-meta sm:w-28 shrink-0 sm:pt-[3px]">{f.label}</dt>
              <dd className="type-small !text-[var(--foreground)]">{f.value}</dd>
            </div>
          ))}
        </motion.dl>

        <motion.div className="mt-7 flex flex-wrap gap-3" variants={revealVariants} custom={0.4}>
          <button
            type="button"
            onClick={scrollToProducts}
            className="px-5 py-2.5 rounded-full bg-[var(--button)] text-white text-sm font-semibold hover:bg-[var(--button-hover)] transition-colors"
          >
            See what I&rsquo;ve built
          </button>
          <button
            type="button"
            onClick={scrollToContact}
            className="px-5 py-2.5 rounded-full border border-[var(--button)] text-[var(--button)] text-sm font-semibold hover:bg-[var(--button)] hover:text-white transition-colors"
          >
            Get in touch
          </button>
        </motion.div>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        className="w-full flex-1 max-w-sm"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={revealVariants}
        custom={0.3}
      >
        <ProfileCard
          name="Kevin Magu Kiragu"
          title="Full-Stack Software Engineer"
          handle="kevincodes"
          status="Open to new roles"
          contactText="Contact Me"
          avatarUrl="/official.webp"
          priority
          onContactClick={scrollToContact}
        />
      </motion.div>
    </section>
  );
}
