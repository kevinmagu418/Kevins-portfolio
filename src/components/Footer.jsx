import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import CopyrightIcon from '@mui/icons-material/Copyright';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="w-full px-6 py-8 mt-auto border-t"
      style={{
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-5xl mx-auto flex flex-col gap-6">
        {/* Contact Info - Stacked */}
        <div className="flex flex-col gap-4 text-sm">
          <div className="flex items-center gap-2">
            <EmailIcon fontSize="small" />
            <a
              href="mailto:kevomagunas439@gmail.com"
              className="hover:text-[var(--button)] transition-colors"
            >
              kevomagunas439@gmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <PhoneIcon fontSize="small" />
            <a
              href="tel:+254791848319"
              className="hover:text-[var(--button)] transition-colors"
            >
              +254 791 848 319
            </a>
          </div>
          <div className="flex items-center gap-2">
            <LinkedInIcon fontSize="small" />
            <a
              href="https://www.linkedin.com/in/kevin-kiragu-b1b8292b8/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--button)] transition-colors"
            >
              LinkedIn
            </a>
          </div>
          <div className="flex items-center gap-2">
            <GitHubIcon fontSize="small" />
            <a
              href="https://github.com/kevinmagu418"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--button)] transition-colors"
            >
              GitHub
            </a>
          </div>
          <div className="flex items-center gap-2">
            <LocationOnIcon fontSize="small" />
            <span>Nairobi, Kenya</span>
          </div>
        </div>

        {/* Divider (Optional) */}
        <div className="border-t border-[var(--border)]" />

        {/* Copyright */}
        <div className="flex items-center gap-2 text-sm justify-center">
          <CopyrightIcon fontSize="small" />
          <span>{year} Kevin Kiragu. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
