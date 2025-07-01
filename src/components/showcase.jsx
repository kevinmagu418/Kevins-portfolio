'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import FolderSpecialIcon from '@mui/icons-material/FolderSpecial';

const projects = [
  {
    title: 'BonnieGraphics',
    description: 'A sleek portfolio site for a graphics designer built with Next.js and Tailwind.',
    image: '/projects/jubilee.jpg',
    stack: ['Next.js', 'Tailwind', 'Material UI'],
    live: 'https://bonnie-graphics.vercel.app/',
    github: 'https://github.com/kevin/bonniegraphics',
  },
  {
    title: 'Scoresolutions',
    description: 'Immigration company profile.',
    image: '/projects/FOREIGN-NATIONALS.jpg',
    stack: ['React', 'Material UI', 'Tailwind'],
    live: 'https://score-solution-zl12.vercel.app/',
    github: 'https://github.com/kevin/scoresolutions',
  },
  {
    title: 'Egerdrive',
    description: 'An Uber-style ride-sharing app tailored for university students.',
    image: '/projects/ride.jpeg',
    stack: ['React Native', 'Node.js', 'PostgreSQL'],
    github: 'https://github.com/kevin/egerdrive',
  },
  {
    title: 'NextAuth System',
    description: 'Role-based authentication with OAuth and JWT using NextAuth.js and PostgreSQL.',
    image: '/projects/authlogo.png',
    stack: ['Next.js', 'NextAuth', 'PostgreSQL'],
    github: 'https://github.com/kevin/nextauth-system',
  },
  {
    title: 'Crowdfunding Platform',
    description: 'A full-stack crowdfunding platform for social and tech causes.',
    image: '/projects/utafitilogo.png',
    stack: ['MERN Stack', 'Express', 'MongoDB'],
    github: 'https://github.com/kevin/crowdfunding-platform',
  },
  {
    title: 'BingwaShambani ML Model',
    description: 'A Python ML app for classifying crop diseases using image data.',
    image: '/projects/farmer.jpg',
    stack: ['Python', 'Sklearn', 'Flask'],
    github: 'https://github.com/kevin/bingwashambani-ml',
  },
];

export default function Showcase() {
  return (
    <section id="showcase" className="px-6 py-20 max-w-6xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center flex items-center justify-center gap-2">
        <FolderSpecialIcon fontSize="large" className="text-[var(--button)]" />
        Featured Projects
      </h2>

      <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="bg-[var(--background)] border border-[var(--border)] shadow-md rounded-xl overflow-hidden flex flex-col hover:shadow-lg transition-shadow"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className="relative w-full h-52">
              <Image
                src={project.image}
                alt={`${project.title} thumbnail`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={90}
                className="object-cover"
              />
            </div>

            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-xl font-semibold text-[var(--foreground)]">
                {project.title}
              </h3>
              <p className="text-sm text-[var(--secondary)]">{project.description}</p>

              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, i) => (
                  <span
                    key={i}
                    className="text-xs bg-[var(--button)]/10 text-[var(--button)] px-2 py-0.5 rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 mt-4 flex-wrap">
                {project.live && (
                  <Link
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm px-4 py-2 bg-[var(--button)] text-white rounded-full hover:bg-[var(--button-hover)] transition-colors"
                  >
                    Live Demo
                  </Link>
                )}
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm px-4 py-2 border border-[var(--button)] text-[var(--button)] rounded-full hover:bg-[var(--button)] hover:text-white transition-colors"
                >
                  GitHub
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
