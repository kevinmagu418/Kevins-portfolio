'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import FolderSpecialIcon from '@mui/icons-material/FolderSpecial';
import GitHubIcon from '@mui/icons-material/GitHub';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { clientProjects } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

const linkBtn =
  'inline-flex items-center gap-1.5 text-sm px-4 py-2 rounded-full transition-colors';

export default function Showcase() {
  return (
    <section id="showcase" className="px-6 py-20 max-w-6xl mx-auto">
      <SectionHeading
        icon={FolderSpecialIcon}
        title="Featured Projects"
        intro="Client work: websites and digital storefronts delivered for businesses."
      />

      <div className="grid gap-6 md:grid-cols-2">
        {clientProjects.map((project, index) => (
          <motion.article
            key={project.title}
            className="group bg-[var(--background)] border border-[var(--border)] shadow-md rounded-xl overflow-hidden flex flex-col hover:shadow-lg hover:border-[var(--button)]/40 transition-all"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
          >
            <div className="relative w-full aspect-[16/9] overflow-hidden border-b border-[var(--border)]">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="p-5 flex flex-col flex-1 gap-3">
              <span className="type-meta">
                Client project · {project.category}
              </span>
              <h3 className="type-h3">{project.title}</h3>
              <p className="type-small">{project.description}</p>

              <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
                {project.stack.map((tech) => (
                  <li key={tech} className="text-xs bg-[var(--button)]/10 text-[var(--button)] px-2 py-0.5 rounded">
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="flex gap-3 mt-auto pt-4 flex-wrap">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} live demo`}
                  className={`${linkBtn} bg-[var(--button)] text-white hover:bg-[var(--button-hover)]`}
                >
                  <OpenInNewIcon sx={{ fontSize: 16 }} />
                  Live Demo
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} source code on GitHub`}
                  className={`${linkBtn} border border-[var(--button)] text-[var(--button)] hover:bg-[var(--button)] hover:text-white`}
                >
                  <GitHubIcon sx={{ fontSize: 16 }} />
                  GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
