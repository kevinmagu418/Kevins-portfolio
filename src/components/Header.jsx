'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

const navLinks = [
  { href: '#welcome', label: 'Home' },
  { href: '#whychooseme', label: 'About' },
  { href: '#products', label: 'Products' },
  { href: '#showcase', label: 'Projects' },
  { href: '#devtoolbox', label: 'DevToolbox' },
  { href: '#contactme', label: 'Contact' },
];

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const onHome = pathname === '/';
  const [scrollSection, setActiveSection] = useState('');
  // On a case-study page, highlight "Products"
  const activeSection = onHome ? scrollSection : pathname.startsWith('/products') ? '#products' : '';
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Smooth scroll to section. The fixed-header offset comes from
  // `scroll-padding-top` in globals.css, so there's no magic number here.
  const handleSmoothScroll = (e, href) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetEl = onHome ? document.querySelector(href) : null;
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', href);
    } else {
      // Not on the home page (e.g. a case study): go home, then to the section
      router.push(`/${href}`);
    }
  };


  // Active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;
      let currentSection = '';
      for (const { href } of navLinks) {
        const el = document.querySelector(href);
        if (el) {
          const offsetTop = el.offsetTop;
          const offsetHeight = el.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            currentSection = href;
            break;
          }
        }
      }
      if (currentSection) setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex items-center justify-between backdrop-blur-md bg-[var(--background)] shadow-md">
        {/* Logo */}
        <Link
          href="#welcome"
          onClick={(e) => handleSmoothScroll(e, '#welcome')}
          aria-label="Magu.dev home"
          className="flex items-center space-x-2 shrink-0"
        >
          <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 1, ease: 'linear' }}>
            {/* Both logos are rendered; CSS shows the right one for the theme */}
            <Image
              src="/magudark_logo.png"
              alt="Magu.dev Logo"
              width={433}
              height={577}
              className="hidden dark:block h-16 sm:h-[88px] w-auto object-contain"
              priority
            />
            <Image
              src="/magulight_logo.png"
              alt="Magu.dev Logo"
              width={433}
              height={577}
              className="block dark:hidden h-16 sm:h-[88px] w-auto object-contain"
              priority
            />
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4 px-4 py-2 bg-white/5 dark:bg-black/10 rounded-full border border-white/10 backdrop-blur-md">
          {navLinks.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={(e) => handleSmoothScroll(e, href)}
              className={`relative text-sm font-medium px-3 py-1 transition-colors ${
                activeSection === href
                  ? 'text-[var(--button)] font-semibold'
                  : 'text-[var(--foreground)] hover:text-[var(--button)]'
              }`}
            >
              {activeSection === href && (
                <motion.span
                  layoutId="active-dot"
                  className="absolute left-0 top-1/2 -translate-x-1.5 -translate-y-1/2 w-1.5 h-1.5 bg-purple-500 rounded-full"
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              {label}
            </a>
          ))}
        </nav>

        {/* GitHub CTA (Desktop) */}
        <motion.a
          href="https://github.com/kevinmagu418"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:inline-block ml-4 px-4 py-2 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 text-white text-sm font-medium shadow-lg hover:scale-105 transition-transform"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          ⭐ Star On GitHub
        </motion.a>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          className="md:hidden z-50 text-[var(--foreground)]"
        >
          {isMobileMenuOpen ? <CloseIcon fontSize="medium" /> : <MenuIcon fontSize="medium" />}
        </button>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-30"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              ref={menuRef}
              className="fixed top-0 right-0 h-full w-[80%] max-w-xs bg-[var(--background)]/95 z-40 flex flex-col items-start px-6 py-12 space-y-6 overflow-y-auto shadow-xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Close menu"
                className="self-end mb-4 text-[var(--foreground)]"
              >
                <CloseIcon />
              </button>

              {navLinks.map(({ href, label }, index) => (
                <motion.a
                  key={href}
                  href={href}
                  onClick={(e) => handleSmoothScroll(e, href)}
                  className="text-lg font-medium text-[var(--foreground)] hover:text-[var(--button)] transition-colors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {label}
                </motion.a>
              ))}

              <a
                href="https://github.com/kevinmagu418"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 px-5 py-2 rounded-full bg-gradient-to-tr from-purple-500 to-indigo-500 text-white font-medium"
              >
                ⭐ Star On GitHub
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
