'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import PendingOutlinedIcon from '@mui/icons-material/PendingOutlined';
import CloudOutlinedIcon from '@mui/icons-material/CloudOutlined';
import { products, getProduct } from '@/data/portfolio';
import { PortfolioIcon, LINK_ICONS } from './portfolioIcons';
import { StatusPill } from './FeaturedProducts';

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease: 'easeOut' },
};

function SectionTitle({ children, icon }) {
  return (
    <h2 className="text-xs font-bold text-[var(--button)] uppercase tracking-[0.2em] mb-5 flex items-center gap-2">
      {icon}
      {children}
    </h2>
  );
}

function Gallery({ product }) {
  const { gallery } = product;
  if (!gallery?.images?.length) return null;
  const portrait = gallery.orientation === 'portrait';
  return (
    <motion.section {...reveal} aria-labelledby="gallery-title">
      <SectionTitle>
        <span id="gallery-title">Product Features In Action</span>
      </SectionTitle>
      {gallery.note && (
        <p className="text-sm text-[var(--secondary)] mb-4 flex items-start gap-2">
          <InfoOutlinedIcon sx={{ fontSize: 18 }} className="mt-0.5 shrink-0" />
          {gallery.note}
        </p>
      )}
      <div className={portrait ? 'grid grid-cols-2 sm:grid-cols-3 gap-4' : 'grid grid-cols-1 gap-6'}>
        {gallery.images.map((img) => (
          <figure key={img.src} className="flex flex-col gap-2">
            <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--button)]/[0.04]">
              <Image
                src={img.src}
                alt={`${product.title}: ${img.caption}`}
                width={img.width}
                height={img.height}
                sizes={portrait ? '(max-width: 640px) 50vw, 260px' : '(max-width: 1024px) 100vw, 760px'}
                className="w-full h-auto transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <figcaption className="text-xs text-[var(--secondary)] leading-snug">{img.caption}</figcaption>
          </figure>
        ))}
      </div>
    </motion.section>
  );
}

function ProjectStatus({ status }) {
  if (!status) return null;
  const groups = [
    { key: 'implemented', title: 'Built and live', icon: <CheckCircleIcon sx={{ fontSize: 18 }} />, tone: 'text-green-700 dark:text-green-400 border-green-500/25 bg-green-500/5' },
    { key: 'previews', title: 'Interface previews', icon: <VisibilityOutlinedIcon sx={{ fontSize: 18 }} />, tone: 'text-[var(--button)] border-[var(--button)]/25 bg-[var(--button)]/5' },
    { key: 'pending', title: 'Awaiting implementation', icon: <PendingOutlinedIcon sx={{ fontSize: 18 }} />, tone: 'text-amber-700 dark:text-amber-400 border-amber-500/25 bg-amber-500/5' },
  ];
  return (
    <motion.section {...reveal} aria-labelledby="status-title">
      <SectionTitle>
        <span id="status-title">Project Status</span>
      </SectionTitle>
      <div className="grid gap-4 md:grid-cols-3">
        {groups.map((g) =>
          status[g.key]?.length ? (
            <div key={g.key} className={`p-5 rounded-2xl border ${g.tone}`}>
              <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                {g.icon}
                {g.title}
              </h3>
              <ul className="space-y-2">
                {status[g.key].map((item) => (
                  <li key={item} className="text-sm text-[var(--secondary)] leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ) : null
        )}
      </div>
    </motion.section>
  );
}

function Architecture({ product }) {
  return (
    <div className="p-6 rounded-2xl bg-[var(--button)]/[0.04] border border-[var(--button)]/15">
      <h2 className="text-sm font-bold text-[var(--foreground)] mb-6 uppercase tracking-widest">
        {product.architectureTitle || 'Architecture'}
      </h2>
      <ol className="flex flex-col">
        {product.architecture.map((node, i) => (
          <li key={node.label} className="flex flex-col">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 shrink-0 rounded-full bg-[var(--background)] flex items-center justify-center text-[var(--button)] border border-[var(--border)]">
                <PortfolioIcon name={node.icon} sx={{ fontSize: 20 }} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[var(--foreground)]">{node.label}</p>
                <p className="text-[11px] text-[var(--secondary)] uppercase tracking-wide">{node.sub}</p>
              </div>
            </div>
            {i < product.architecture.length - 1 && (
              <div className="w-10 flex justify-center py-1 text-[var(--button)]/60" aria-hidden>
                <ArrowDownwardIcon sx={{ fontSize: 16 }} />
              </div>
            )}
          </li>
        ))}
      </ol>
      {product.deployment && (
        <p className="mt-6 pt-4 border-t border-[var(--border)] text-xs text-[var(--secondary)] flex items-start gap-2">
          <CloudOutlinedIcon sx={{ fontSize: 16 }} className="shrink-0" />
          <span>
            <span className="font-semibold text-[var(--foreground)]">Deployment: </span>
            {product.deployment}
          </span>
        </p>
      )}
    </div>
  );
}

export default function CaseStudy({ slug }) {
  const product = getProduct(slug);
  const others = products.filter((p) => p.slug !== slug);

  return (
    <article className="px-6 pt-28 sm:pt-36 pb-20 max-w-6xl mx-auto">
      <Link
        href="/#products"
        className="inline-flex items-center gap-1.5 text-sm text-[var(--secondary)] hover:text-[var(--button)] transition-colors mb-8"
      >
        <ArrowBackIcon sx={{ fontSize: 18 }} />
        All products
      </Link>

      {/* Hero */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-5 mb-10"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--button)]">
          Product case study · {product.category}
        </p>
        <h1 className="text-4xl md:text-5xl font-bold">{product.title}</h1>
        <p className="text-lg md:text-xl text-[var(--secondary)] max-w-3xl">{product.tagline}</p>
        <StatusPill status={product.status} />
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative aspect-[16/10] rounded-3xl overflow-hidden border border-[var(--border)] shadow-xl mb-14"
      >
        <Image src={product.cover.src} alt={product.cover.alt} fill priority sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover" />
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-14 min-w-0">
          <motion.section {...reveal} aria-labelledby="overview-title">
            <SectionTitle icon={<InfoOutlinedIcon sx={{ fontSize: 16 }} />}>
              <span id="overview-title">Overview</span>
            </SectionTitle>
            <div className="space-y-4">
              {product.overview.map((para) => (
                <p key={para} className="text-lg text-[var(--secondary)] leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            {product.principle && (
              <blockquote className="mt-6 pl-5 border-l-4 border-[var(--button)] text-xl font-semibold text-[var(--foreground)]">
                “{product.principle}”
              </blockquote>
            )}
          </motion.section>

          <ProjectStatus status={product.projectStatus} />

          <Gallery product={product} />

          <motion.div {...reveal} className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/15">
              <h2 className="font-bold text-red-600 dark:text-red-400 mb-2">The Challenge</h2>
              <p className="text-sm text-[var(--secondary)] leading-relaxed">{product.problem}</p>
            </div>
            <div className="p-6 rounded-2xl bg-green-500/5 border border-green-500/15">
              <h2 className="font-bold text-green-700 dark:text-green-400 mb-2">The Solution</h2>
              <p className="text-sm text-[var(--secondary)] leading-relaxed">{product.solution}</p>
            </div>
          </motion.div>

          <motion.section {...reveal} aria-labelledby="stack-title">
            <SectionTitle>
              <span id="stack-title">Built With</span>
            </SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="flex gap-4 p-4 rounded-xl bg-[var(--button)]/[0.03] border border-[var(--border)] hover:border-[var(--button)]/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--button)]/10 flex items-center justify-center text-[var(--button)] shrink-0">
                    <PortfolioIcon name={tech.icon} sx={{ fontSize: 20 }} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--foreground)] mb-1">{tech.name}</p>
                    <p className="text-xs text-[var(--secondary)] leading-snug">{tech.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.section>

          <motion.section {...reveal} aria-labelledby="features-title">
            <SectionTitle>
              <span id="features-title">Key Features</span>
            </SectionTitle>
            {product.featuresNote && <p className="text-sm text-[var(--secondary)] mb-4">{product.featuresNote}</p>}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {product.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[var(--secondary)]">
                  <CheckCircleIcon sx={{ fontSize: 18 }} className="text-[var(--button)] shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-8 lg:sticky lg:top-32 self-start">
          <Architecture product={product} />

          <div className="flex flex-col gap-3">
            {product.links.map((link, i) => {
              const Icon = LINK_ICONS[link.kind] || LINK_ICONS.live;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors ${
                    i === 0
                      ? 'bg-[var(--button)] text-white hover:bg-[var(--button-hover)]'
                      : 'border border-[var(--border)] text-[var(--foreground)] hover:border-[var(--button)] hover:text-[var(--button)]'
                  }`}
                >
                  <Icon sx={{ fontSize: 20 }} />
                  {link.label}
                </a>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Other products */}
      <nav aria-label="Other products" className="mt-20 pt-10 border-t border-[var(--border)]">
        <h2 className="text-sm font-bold uppercase tracking-widest text-[var(--secondary)] mb-6">More products</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group flex items-center gap-4 p-4 rounded-2xl border border-[var(--border)] hover:border-[var(--button)]/50 hover:shadow-lg transition-all"
            >
              <div className="relative w-28 aspect-[16/10] rounded-lg overflow-hidden shrink-0">
                <Image src={p.cover.src} alt="" fill sizes="112px" className="object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-[var(--foreground)]">{p.title}</p>
                <p className="text-xs text-[var(--secondary)] truncate">{p.category}</p>
              </div>
              <ArrowForwardIcon className="text-[var(--button)] transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </nav>
    </article>
  );
}
