import type { Metadata } from 'next';
import { Manrope, Instrument_Serif } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Arshdeep Dental Clinic — Gentle dentistry for every kind of smile',
  description:
    "A calm, modern dental studio: check-ups, whitening, clear aligners, implants and kids' dentistry, with clear prices and same-week appointments.",
  openGraph: {
    title: 'Arshdeep Dental Clinic — Gentle dentistry for every kind of smile',
    description:
      "A calm, modern dental studio: check-ups, whitening, clear aligners, implants and kids' dentistry, with clear prices and same-week appointments.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arshdeep Dental Clinic — Gentle dentistry for every kind of smile',
    description:
      "A calm, modern dental studio: check-ups, whitening, clear aligners, implants and kids' dentistry, with clear prices and same-week appointments.",
  },
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('mintbloom-theme');
    if (t && ['mint','dark','ocean','blossom','sand'].indexOf(t) !== -1) {
      document.documentElement.dataset.theme = t;
    } else {
      document.documentElement.dataset.theme = 'mint';
    }
  } catch(e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body id="top" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
