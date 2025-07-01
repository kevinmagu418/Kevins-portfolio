'use client';

import { motion } from 'framer-motion';
import ProfileCard from './profileCard';

const revealVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Welcome() {
  return (
    <section
      id="welcome"
      className=" scroll-mt-28 min-h-screen flex flex-col-reverse md:flex-row items-center justify-center px-6 py-20 gap-8"
      style={{ scrollMarginTop: '100px' }}
    >
      {/* Text Column */}
      <div className="flex-1 max-w-xl space-y-6">
        <motion.h1
          className="text-4xl md:text-5xl font-bold"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={revealVariants}
          custom={0}
        >
          Hi, I’m Kevin Kiragu.
        </motion.h1>

        <motion.p
          className="text-lg text-[var(--secondary)]"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={revealVariants}
          custom={0.2}
        >
          A JavaScript Jedi by day, Python-powered AI whisperer by night. From building sleek UIs with
          React to training machine learning models, I’m all about creating experiences that are both
          smart and delightful.
        </motion.p>
      </div>

      {/* Profile Card */}
      <motion.div
        className="flex-1 max-w-sm"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={revealVariants}
        custom={0.4}
      >
        <ProfileCard
          name="Kevin Kiragu"
          title="Full-Stack Developer"
          handle="kevincodes"
          status="Online"
          contactText="Contact Me"
          avatarUrl="/official.png" // make sure the image exists in /public
          onContactClick={() => console.log('Contact clicked')}
        />
      </motion.div>



    </section>
  );
}
