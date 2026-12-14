'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from './SectionHeading';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { products } from '@/data/portfolio';
import { LINK_ICONS, STATUS_STYLES } from './portfolioIcons';

export function StatusPill({ status, className = '' }) {
  if (!status) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wider ${
        STATUS_STYLES[status.tone] || STATUS_STYLES.info
      } ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current" aria-hidden />
      {status.label}
    </span>
  );
}

export default function FeaturedProducts() {
  return (
    <section id="products" className="px-6 py-20 max-w-6xl mx-auto">
      <SectionHeading
        icon={RocketLaunchIcon}
        title="Featured Products"
        intro="My own software products, which I conceived, architected and engineered end to end, from system design and AI integration to deployment."
      />

      <div className="flex flex-col gap-8 md:gap-10">
        {products.map((product, index) => {
          const reversed = index % 2 === 1;
          const caseStudyHref = `/products/${product.slug}`;
          return (
            <motion.article
              key={product.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="group relative grid lg:grid-cols-2 gap-6 lg:gap-10 items-center p-4 sm:p-6 rounded-3xl border border-[var(--border)] bg-[var(--button)]/[0.03] shadow-md hover:shadow-xl hover:border-[var(--button)]/40 transition-all duration-300"
            >
              {/* Cover */}
              <Link
                href={caseStudyHref}
                aria-label={`Read the ${product.title} case study`}
                className={`relative block aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border)] ${
                  reversed ? 'lg:order-2' : ''
                }`}
              >
                <Image
                  src={product.cover.src}
                  alt={product.cover.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </Link>

              {/* Content */}
              <div className="flex flex-col gap-4 px-1 sm:px-2 lg:py-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="type-eyebrow">
                    {String(index + 1).padStart(2, '0')} · {product.category}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="type-h3-lg">{product.title}</h3>
                  <p className="type-small font-medium">{product.tagline}</p>
                </div>

                <p className="type-body">{product.summary}</p>

                <StatusPill status={product.status} className="self-start" />

                <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
                  {product.cardStack.map((tech) => (
                    <li
                      key={tech}
                      className="text-xs bg-[var(--button)]/10 text-[var(--button)] px-2.5 py-1 rounded-md font-medium"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    href={caseStudyHref}
                    className="inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full bg-[var(--button)] text-white hover:bg-[var(--button-hover)] transition-colors"
                  >
                    Read case study
                    <ArrowForwardIcon fontSize="small" className="transition-transform group-hover:translate-x-0.5" />
                  </Link>
                  {/* The card keeps it to two links; the case study lists them all */}
                  {product.links.slice(0, 2).map((link) => {
                    const Icon = LINK_ICONS[link.kind] || LINK_ICONS.live;
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium px-4 py-2.5 rounded-full border border-[var(--button)] text-[var(--button)] hover:bg-[var(--button)] hover:text-white transition-colors"
                      >
                        <Icon sx={{ fontSize: 18 }} />
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
