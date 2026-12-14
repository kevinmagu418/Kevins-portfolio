'use client';

import { motion } from 'framer-motion';
import EmojiObjects from '@mui/icons-material/EmojiObjects';
import Favorite from '@mui/icons-material/Favorite';
import ThumbUp from '@mui/icons-material/ThumbUp';
import TrendingUp from '@mui/icons-material/TrendingUp';
import EmojiPeople from '@mui/icons-material/EmojiPeople';
import ProfileCard from './profileCard';
import SectionHeading from './SectionHeading';

const items = [
  {
    icon: <EmojiObjects fontSize="medium" className="text-yellow-500" />,
    title: 'What I believe',
    text: 'Code should be simple enough for the next person to read, and every screen should make sense to the person using it. If users get confused, the work isn’t finished, no matter how tidy the code behind it is.',
  },
  {
    icon: <ThumbUp fontSize="medium" className="text-green-500" />,
    title: 'Strengths',
    text: 'React, Next.js and React Native with TypeScript on the front end. Node.js, Express, Python and FastAPI on the back end, with Supabase, PostgreSQL or MongoDB for data. I’m also comfortable adding AI to a product with RAG, LLM APIs and computer vision models.',
  },
  {
    icon: <TrendingUp fontSize="medium" className="text-red-400" />,
    title: 'Where I’m improving',
    text: 'I can spend too long on edge cases and polish. These days I ship a solid first version, get it in front of real users, and improve it from what they tell me.',
  },
  {
    icon: <Favorite fontSize="medium" className="text-pink-500" />,
    title: 'What drives me',
    text: 'Taking a messy, real problem, like a farmer guessing what is wrong with a crop or someone checking ten job boards every morning, and turning it into something simple that just works.',
  },
];

const revealVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6 },
  }),
};

export default function WhyChooseMe() {
  return (
    <section id="whychooseme" className="px-6 py-24 bg-[var(--background)] text-[var(--foreground)]">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={revealVariants}
        custom={0}
      >
        <SectionHeading
          icon={EmojiPeople}
          title="Why work with me?"
          intro="I care about the whole product, not only my part of the code. I want to know why a feature exists, who it’s for, and what happens when the network drops halfway through. That habit comes from building my own products and from shipping sites for real clients with real deadlines."
        />
      </motion.div>

      {/* Beliefs Grid */}
      <div className="grid gap-5 md:grid-cols-2 max-w-5xl mx-auto mb-16">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            className="bg-white/5 dark:bg-black/10 border border-[var(--border)] p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={revealVariants}
            custom={(i % 2) + 1}
          >
            <div className="flex items-center gap-3 mb-3">
              {item.icon}
              <h3 className="type-h3">{item.title}</h3>
            </div>
            <p className="type-small">{item.text}</p>
          </motion.div>
        ))}
      </div>

      {/* Profile Card at Bottom */}
      <motion.div
        className="max-w-sm mx-auto"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={revealVariants}
        custom={1}
      >
        <ProfileCard
          name="Kevin Magu Kiragu"
          title="Full-Stack Software Engineer"
          handle="kevincodes"
          status="Available for client projects"
          contactText="Start a Project"
          avatarUrl="/toilandmoil.webp"
        />
      </motion.div>
    </section>
  );
}
