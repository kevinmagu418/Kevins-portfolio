'use client';

import { motion } from 'framer-motion';
import { EmojiObjects, Favorite, ThumbUp, WarningAmber } from '@mui/icons-material';
import ProfileCard from './profileCard';

const items = [
  {
    icon: <EmojiObjects fontSize="large" className="text-yellow-500" />,
    title: 'Core Beliefs',
    text: 'I believe in clean, maintainable code and delivering value through thoughtful design and smart automation. Every line I write is user-focused.',
  },
  {
    icon: <ThumbUp fontSize="large" className="text-green-500" />,
    title: 'Strengths',
    text: 'React, Node, Express, AI/ML (Python), MongoDB/PostgreSQL, REST APIs, CI/CD, and cloud deployment. I bridge frontend creativity with backend architecture.',
  },
  {
    icon: <WarningAmber fontSize="large" className="text-red-400" />,
    title: 'Shortcomings',
    text: 'Sometimes I go too deep into edge-cases or performance — but I’m learning to balance perfection with practicality.',
  },
  {
    icon: <Favorite fontSize="large" className="text-pink-500" />,
    title: 'Passion',
    text: 'I love turning technical challenges into simple, elegant digital experiences that scale and impress.',
  },
];

const revealVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6 },
  }),
};

export default function WhyChooseMe() {
  return (
    <section
      id="whychooseme"
      className="px-6 py-24 bg-[var(--background)] text-[var(--foreground)]"
      style={{ scrollMarginTop: '100px' }}
    >
      {/* Intro heading */}
      <motion.div
        className="max-w-4xl mx-auto text-center space-y-6 mb-16"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={revealVariants}
      >
        <motion.h2 className="text-4xl md:text-5xl font-bold" custom={0}>
          💡 Why Choose Me?
        </motion.h2>

        <motion.p
          className="text-lg text-[var(--secondary)]"
          custom={1}
        >
          I’m not just a developer — I’m a "Full-Stack Problem Solver" who thrives on creating reliable,
          scalable, and delightful digital products. Whether it’s frontend finesse or backend robustness,
          I build solutions that work.
        </motion.p>
      </motion.div>

      {/* Beliefs Grid */}
      <div className="grid gap-8 md:grid-cols-2 max-w-6xl mx-auto mb-16">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            className="bg-white/5 dark:bg-black/10 border border-[var(--border)] p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={revealVariants}
            custom={i + 2}
          >
            <div className="flex items-center gap-4 mb-3">
              {item.icon}
              <h3 className="text-xl font-semibold">{item.title}</h3>
            </div>
            <p className="text-sm text-[var(--secondary)]">{item.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Optional: Profile Card at Bottom */}
      <motion.div
        className="max-w-sm mx-auto"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={revealVariants}
        custom={items.length + 3}
      >
        <ProfileCard
          name="Kevin Kiragu"
          title="Full-Stack Web Developer"
          handle="kevincodes"
          status="Available for Projects"
          contactText="Start a Project"
          avatarUrl="/toilandmoil.png" // add this image in your public folder
          onContactClick={() => window.location.href = '#contactme'}
        />
      </motion.div>
    </section>
  );
}
