import {
  Bricolage_Grotesque,
  Manrope,
  Instrument_Serif,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Loader from "@/components/Loader";
import ScrollEffects from "@/components/ScrollEffects";
import TopBar from "@/components/Topbar";
import Footer from "@/components/Footer";

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#f6f6f3" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

const display = Bricolage_Grotesque({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  variable: "--font-serif-face",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono-face",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://ankushmaurya.vercel.app"),
  title: {
    default: "Ankush Maurya | Full Stack Developer Lucknow",
    template: "%s | Ankush Maurya",
  },
  description:
    "Ankush Maurya – Full Stack Developer from Lucknow specializing in MERN stack, Next.js & scalable backend systems. View live projects and hire for freelance work.",
  keywords: [
    "Ankush Maurya",
    "Ankush Maurya Portfolio",
    "Ankush Maurya Lucknow",
    "Ankush Maurya Full Stack Developer Lucknow",
    "Full Stack Developer Lucknow",
    "MERN Stack Developer India",
    "Next.js Developer Portfolio",
    "Freelance Web Developer Lucknow",
    "React Developer for Hire",
    "Backend Developer Node.js Express",
    "MongoDB Developer India",
    "TypeScript Full Stack Developer",
    "Hospital Website Development",
    "AI Fashion Model Generator App",
    "Responsive Web Design Developer",
    "Scalable Backend Systems Developer",
  ],
  openGraph: {
    title: "Ankush Maurya | Full Stack Developer Lucknow",
    description:
      "Ankush Maurya – Full Stack Developer from Lucknow specializing in MERN stack, Next.js & scalable backend systems. View live projects and hire for freelance work.",
    url: "https://ankushmaurya.vercel.app",
    siteName: "Ankush Maurya Portfolio",
    images: [
      {
        url: "/Mylogo.png",
        width: 1200,
        height: 630,
        alt: "Ankush Maurya – Full Stack Developer Lucknow",
      },
    ],
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: "/icon-192x192.png",
    apple: "/apple-icon.png",
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Ankush Maurya | Full Stack Developer",
  },
  formatDetection: {
    telephone: false,
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankush Maurya | Full Stack Developer Lucknow",
    description:
      "Ankush Maurya – Full Stack Developer from Lucknow specializing in MERN stack, Next.js & scalable backend systems. View live projects and hire for freelance work.",
    images: ["/Mylogo.png"],
  },
};

// JSON-LD structured data
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://ankushmaurya.vercel.app/#person",
      name: "Ankush Maurya",
      url: "https://ankushmaurya.vercel.app",
      image: "https://ankushmaurya.vercel.app/me.jpeg",
      jobTitle: "Full Stack Developer",
      description:
        "Full Stack Developer from Lucknow, India, specializing in MERN stack, Next.js, and scalable backend systems. Available for freelance web development projects.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lucknow",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.linkedin.com/in/mauryaankush",
        "https://github.com/aankushmaurya",
        "https://www.instagram.com/mr.unstopable0/",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "TypeScript",
        "MERN Stack",
        "Full Stack Development",
        "Freelance Web Development",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "BN College of Engineering & Technology",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressCountry: "IN",
        },
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ankushmaurya.vercel.app/#website",
      url: "https://ankushmaurya.vercel.app",
      name: "Ankush Maurya – Full Stack Developer Portfolio",
      description:
        "Portfolio of Ankush Maurya, Full Stack Developer from Lucknow specializing in MERN stack, Next.js & scalable backend systems.",
      publisher: {
        "@id": "https://ankushmaurya.vercel.app/#person",
      },
      inLanguage: "en-IN",
    },
  ],
};

// Runs before paint: applies the saved theme (no flash of the wrong theme),
// enables reveal animations only when JS is available, and skips the intro
// loader after the first view in a session.
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('theme')||'dark';var r=t==='system'?(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):t;d.classList.remove('dark','light');d.classList.add(r);d.style.colorScheme=r}catch(e){}try{if(sessionStorage.getItem('seen-loader'))d.classList.add('loader-seen');else sessionStorage.setItem('seen-loader','1')}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      className={`dark ${display.variable} ${body.variable} ${serif.variable} ${mono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Must be a plain inline script: it has to run before first paint.
            (next/script "beforeInteractive" runs later, after the JS bundle loads,
            which made the loader and reveal animations flash on every refresh.) */}
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] btn btn-primary"
        >
          Skip to content
        </a>
        <div className="page-backdrop" aria-hidden="true" />
        <Loader />
        <ScrollEffects />
        <TopBar />
        <main id="main" className="mx-auto min-h-[calc(100svh-6rem)] max-w-5xl px-5 sm:px-6">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
