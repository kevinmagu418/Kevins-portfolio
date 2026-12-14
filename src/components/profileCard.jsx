'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export function scrollToContact() {
  const el = document.getElementById('contactme');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', '#contactme');
  }
}

export default function ProfileCard({
  name,
  title,
  handle,
  status = 'Online',
  contactText = 'Contact Me',
  avatarUrl,
  avatarAlt,
  priority = false,
  onContactClick = scrollToContact,
}) {
  return (
    <motion.div
      whileHover={{ rotateY: 8, rotateX: -4 }}
      transition={{ type: 'spring', stiffness: 120 }}
      className="relative w-full max-w-sm sm:max-w-md rounded-3xl p-6 backdrop-blur-lg border border-[var(--border)] shadow-xl overflow-hidden"
      style={{
        background: 'rgba(255, 255, 255, 0.1)',
        boxShadow: '0 15px 50px rgba(0, 0, 0, 0.2)',
      }}
    >
      {/* Floating Background Shapes */}
      <motion.div
        aria-hidden
        className="absolute w-40 h-40 rounded-full bg-purple-400 opacity-10 blur-2xl"
        style={{ top: '-40px', left: '-40px' }}
        animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute w-32 h-32 rounded-full bg-indigo-400 opacity-10 blur-2xl"
        style={{ bottom: '-40px', right: '-40px' }}
        animate={{ x: [0, -20, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
      />

      {/* Content: height follows content instead of a fixed pixel value */}
      <div className="relative z-10 flex flex-col items-center text-center gap-5">
        <div className="space-y-2 mt-2">
          <h2 className="type-h3-lg">{name}</h2>
          <p className="text-sm text-[var(--secondary)]">{title}</p>
        </div>

        <div className="w-full aspect-[4/5] relative overflow-hidden rounded-xl border border-white/10">
          <Image
            src={avatarUrl}
            alt={avatarAlt || `Portrait of ${name}`}
            fill
            sizes="(max-width: 640px) 90vw, 400px"
            className="object-cover object-top"
            priority={priority}
          />
        </div>

        <div className="w-full flex items-center justify-between gap-4 bg-white/10 dark:bg-white/5 p-3 rounded-xl backdrop-blur-sm">
          <div className="text-left">
            <p className="text-sm text-[var(--foreground)] font-medium">@{handle}</p>
            <p className="text-xs text-green-500">{status}</p>
          </div>
          <button
            type="button"
            onClick={onContactClick}
            className="shrink-0 whitespace-nowrap px-4 py-1.5 bg-gradient-to-tr from-purple-500 to-indigo-500 text-white rounded-full text-sm font-medium hover:scale-105 transition-transform"
          >
            {contactText}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
