import { Poppins } from 'next/font/google';
import './globals.css';
import { ThemeProvider, themeInitScript } from '@/contexts/ThemeContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/Themebutton';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const siteUrl = 'https://kevins-portfolio-green.vercel.app';
const title = 'Kevin Kiragu | Full-Stack Software Engineer & Product Builder';
const description =
  'Portfolio of Kevin Kiragu (Magu.dev), a full-stack software engineer and product builder in Kenya: AI-powered mobile apps, autonomous data pipelines, fintech products and client websites.';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: '%s | Kevin Kiragu',
  },
  description,
  keywords: [
    'Kevin Kiragu',
    'Magu.dev',
    'full-stack software engineer',
    'product builder',
    'Next.js developer',
    'React developer',
    'web developer Kenya',
    'Nairobi',
  ],
  authors: [{ name: 'Kevin Kiragu', url: siteUrl }],
  creator: 'Kevin Kiragu',
  alternates: { canonical: '/' },
  icons: {
    icon: '/magudark_logo.png',
    apple: '/magudark_logo.png',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Magu.dev',
    title,
    description,
    locale: 'en_KE',
    images: [{ url: '/official.webp', width: 800, height: 1200, alt: 'Kevin Kiragu' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/official.webp'],
  },
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0a1a' },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className={`${poppins.variable} antialiased flex flex-col min-h-screen`}>
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <ThemeToggle />
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
