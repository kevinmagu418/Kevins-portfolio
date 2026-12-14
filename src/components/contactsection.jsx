'use client';

import HandshakeIcon from '@mui/icons-material/Handshake';
import SectionHeading from './SectionHeading';

import { motion } from 'framer-motion';
import { Icon } from '@iconify/react';
import GitHubIcon from '@mui/icons-material/GitHub';
import PhoneIcon from '@mui/icons-material/Phone';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: 'easeOut' },
  }),
};

const cards = [
  {
    title: 'Email Me',
    icon: <Icon icon="logos:google-gmail" width={28} />,
    text: 'kevomagunas439@gmail.com',
    link: 'mailto:kevomagunas439@gmail.com',
    description: 'Send me an email. I usually reply within 24 hours.',
  },
  {
    title: 'Call Me',
    icon: <PhoneIcon />,
    text: '+254 791 848 319',
    link: 'tel:+254791848319',
    description: 'Prefer a quick chat? Feel free to call me.',
  },
  {
    title: 'GitHub',
    icon: <GitHubIcon />,
    text: 'github.com/kevinmagu418',
    link: 'https://github.com/kevinmagu418',
    description: 'Check out my open source work and side projects.',
  },
  {
    title: 'LinkedIn',
    icon: <LinkedInIcon />,
    text: 'linkedin.com/in/kevin-kiragu',
    link: 'https://www.linkedin.com/in/kevin-kiragu-b1b8292b8/',
    description: 'Connect with me professionally and see my experience.',
  },
  {
    title: 'Chat on WhatsApp',
    icon: <Icon icon="logos:whatsapp-icon" width={28} />,
    text: 'WhatsApp Me',
    link: 'https://wa.me/254791848319',
    description: 'Let’s connect instantly for freelance or collab work.',
  },
];

export default function ContactSection() {
  return (
    <section
      id="contactme"
      className="min-h-[80vh] px-6 py-20 flex flex-col items-center justify-center"
    >
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={textVariants} custom={0}>
        <SectionHeading
          icon={HandshakeIcon}
          title="Let’s Collaborate"
          intro="Got a project in mind? Need a developer, a collaborator, or just want to say hi? Let’s connect and create something impactful together."
        />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 w-full max-w-5xl">
        {cards.map((card, i) => {
          // mailto:/tel: links hand off to the mail/phone app; only web links open a new tab
          const isWeb = card.link.startsWith('http');
          return (
          <motion.a
            key={card.title}
            href={card.link}
            {...(isWeb && { target: '_blank', rel: 'noopener noreferrer' })}
            className="group sm:last:odd:col-span-2 border border-[var(--border)] bg-[var(--background)] rounded-2xl p-6 text-left hover:shadow-xl transition-all hover:scale-[1.02] cursor-pointer"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={textVariants}
            custom={i + 2}
          >
            <div className="flex items-center gap-3 mb-2 text-[var(--button)]">
              {card.icon}
              <h3 className="type-h3 !text-[var(--button)]">{card.title}</h3>
            </div>
            <p className="type-small !text-[var(--foreground)]">{card.text}</p>
            <p className="type-small mt-1.5">{card.description}</p>
          </motion.a>
          );
        })}
      </div>
    </section>
  );
}
