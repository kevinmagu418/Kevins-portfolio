'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function ProfileCard({
  name,
  title,
  handle,
  status = 'Online',
  contactText = 'Contact Me',
  avatarUrl,
  onContactClick = () => {},
}) {
  return (
    <motion.div
      whileHover={{ rotateY: 8, rotateX: -4 }}
      transition={{ type: 'spring', stiffness: 120 }}
      className="relative w-full max-w-sm sm:max-w-md h-[580px] sm:h-[620px] rounded-3xl p-6 backdrop-blur-lg border border-[var(--border)] shadow-xl overflow-hidden"
      style={{
        background: 'rgba(255, 255, 255, 0.1)', // Less dark
        boxShadow: '0 15px 50px rgba(0, 0, 0, 0.2)', // Lighter shadow
      }}
    >
      {/* Floating Background Shapes */}
      <motion.div
        className="absolute w-40 h-40 rounded-full bg-purple-400 opacity-10 blur-2xl"
        style={{ top: '-40px', left: '-40px' }}
        animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-indigo-400 opacity-10 blur-2xl"
        style={{ bottom: '-40px', right: '-40px' }}
        animate={{ x: [0, -20, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-24 h-24 rounded-full bg-blue-300 opacity-5 blur-2xl"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center h-full justify-between py-6">
        <div className="space-y-2 mt-2">
          <h2 className="text-[var(--foreground)] text-2xl font-semibold">{name}</h2>
          <p className="text-sm text-[var(--secondary)]">{title}</p>
        </div>

        {/* Image */}
        <div className="w-full h-[300px] sm:h-[320px] relative overflow-hidden rounded-xl border border-white/10">
          <Image
            src={avatarUrl}
            alt="Avatar"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Bottom Panel */}
        <div className="w-full flex items-center justify-between gap-4 bg-white/10 dark:bg-white/5 p-3 rounded-xl mt-4 backdrop-blur-sm">
          <div className="text-left">
            <p className="text-sm text-[var(--foreground)] font-medium">@{handle}</p>
            <p className="text-xs text-green-500">{status}</p>
          </div>
          <button
            onClick={onContactClick}
            className="px-4 py-1.5 bg-gradient-to-tr from-purple-500 to-indigo-500 text-white rounded-full text-sm font-medium hover:scale-105 transition-transform"
          >
            {contactText}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
