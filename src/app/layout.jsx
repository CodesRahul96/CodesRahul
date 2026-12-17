import './globals.css';
import { DM_Sans, Space_Grotesk } from 'next/font/google';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from '../context/ThemeContext';
import ThemedToaster from '../components/ThemedToaster';
import PortfolioChatbot from '../components/PortfolioChatbot';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-display',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || 'https://www.codesrahul.in'),
  title: {
    default: 'Rahul Misal — Full Stack Developer, Android Engineer, Technical SEO & DevOps Specialist | Pune, India',
    template: '%s | Rahul Misal — CodesRahul',
  },
  description: 'Rahul Misal (CodesRahul) is a Full Stack Developer, Native Android Engineer, Technical SEO/AEO/GEO Specialist, DevOps CI/CD Engineer, Digital Marketer, and Tech Blogger in Pune, India. Building Next.js, MERN, Kotlin apps, and automated cloud pipelines.',
  keywords: [
    'Rahul Misal',
    'CodesRahul',
    'Full Stack Developer Pune',
    'Technical SEO Specialist Pune',
    'AEO GEO Optimization India',
    'Android App Developer Pune',
    'DevOps CI CD Engineer Pune',
    'GitHub Actions Docker Developer',
    'Digital Marketing Analytics GA4 GTM',
    'Tech Blogger Blogsify',
    'Freelance Web Developer Pune',
    'Core Web Vitals Expert India',
    'Next.js Developer Pune',
    'MERN Stack Developer Pune',
    'Kotlin Jetpack Compose Developer',
    'Schema.org JSON-LD Specialist',
    'Hire Full Stack Developer India',
  ],
  authors: [{ name: 'Rahul Misal', url: 'https://www.codesrahul.in' }],
  creator: 'Rahul Misal',
  publisher: 'CodesRahul',
  alternates: {
    canonical: 'https://www.codesrahul.in',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codesrahul.in',
    title: 'Rahul Misal — Full Stack, Android, Technical SEO & DevOps Engineer | Pune, India',
    description: 'Full Stack Developer, Native Android Engineer, Technical SEO/AEO/GEO & Digital Marketing Specialist, DevOps CI/CD Engineer, and Tech Blogger in Pune, India.',
    siteName: 'CodesRahul',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rahul Misal — Full Stack Engineer, Android Developer, Technical SEO & DevOps Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rahul Misal — Full Stack, Android, Technical SEO & DevOps Engineer',
    description: 'Full Stack Web, Native Android (Kotlin), Technical SEO/AEO/GEO, Digital Marketing, DevOps CI/CD & Tech Blogger from Pune, India.',
    creator: '@codesrahul',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/logo.svg?v=2', type: 'image/svg+xml' },
      { url: '/favicon.ico?v=2', sizes: '48x48 32x32 16x16', type: 'image/x-icon' },
      { url: '/icon-192.png?v=2', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png?v=2', sizes: '512x512', type: 'image/png' },
      { url: '/logo.png?v=2', sizes: '96x96', type: 'image/png' },
    ],
    shortcut: '/favicon.ico?v=2',
    apple: [
      { url: '/apple-touch-icon.png?v=2', sizes: '180x180', type: 'image/png' },
    ],
  },
  verification: {
    google: 'jMdcUsLFgDXDPnCIoTOtCuX7FwhAEYZsMcrt16PdVvw',
  },
  other: {
    'geo.region': 'IN-MH',
    'geo.placename': 'Pune',
    'geo.position': '18.5204;73.8567',
    'ICBM': '18.5204, 73.8567',
  },
};

const jsonLdSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://www.codesrahul.in/#person',
      name: 'Rahul Misal',
      alternateName: [
        'CodesRahul',
        'Rahul Misal Pune',
        'codesrahul96',
        'Rahul Developer',
        'Freelance Web Developer Pune',
        'Technical SEO Specialist Pune',
        'Android Developer Pune',
      ],
      url: 'https://www.codesrahul.in',
      image: 'https://www.codesrahul.in/logo.png',
      jobTitle: [
        'Full-Stack Developer',
        'Technical SEO, AEO & GEO Specialist',
        'Android App Developer',
        'DevOps & CI/CD Engineer',
        'Digital Marketing & Analytics Specialist',
        'Technical Blogger',
      ],
      description: 'Rahul Misal is a Full-Stack Developer, Native Android App Developer, Technical SEO/AEO/GEO & Digital Marketing Specialist, DevOps CI/CD Engineer, and Technical Blogger in Pune, Maharashtra, India.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411001',
        addressCountry: 'India',
      },
      sameAs: [
        'https://github.com/CodesRahul96',
        'https://linkedin.com/in/codesrahul',
        'https://instagram.com/codes.rahul',
        'https://blogsify.indevs.in/',
      ],
      knowsAbout: [
        'Full Stack Web Development',
        'Next.js 14 & Next.js 15 App Router',
        'React.js & TypeScript',
        'Node.js & Express REST APIs',
        'MongoDB, PostgreSQL & Supabase',
        'Native Android Development (Kotlin, Jetpack Compose)',
        'Technical SEO, AEO & GEO Optimization',
        'Structured Schema.org JSON-LD Microdata',
        'Core Web Vitals (LCP, INP, CLS)',
        'Digital Marketing, GA4, Google Tag Manager & Search Console',
        'DevOps, Docker & GitHub Actions CI/CD',
        'Linux, Nginx, Cloudflare DNS/CDN & Zero-Downtime Deployments',
        'Technical Blogging & Developer Documentation',
        'HSTS Preload & Web Security Headers',
      ],
    },
    {
      '@type': 'ProfessionalService',
      '@id': 'https://www.codesrahul.in/#service',
      name: 'CodesRahul — Full Stack, Android, Technical SEO & DevOps Services',
      url: 'https://www.codesrahul.in',
      founder: {
        '@id': 'https://www.codesrahul.in/#person',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        addressCountry: 'IN',
      },
      areaServed: [
        { '@type': 'City', name: 'Pune' },
        { '@type': 'State', name: 'Maharashtra' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'AdministrativeArea', name: 'Worldwide (Remote)' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Software Engineering, SEO, DevOps & Content Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Custom Next.js & Full-Stack Web Platforms',
              description: 'End-to-end web applications built with Next.js App Router, React, Node.js, and PostgreSQL/MongoDB.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Native Android & KMP Mobile Applications',
              description: 'Native Android apps engineered in Kotlin with Jetpack Compose, Room DB, and hardware-accelerated media pipelines.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Technical SEO, AEO, GEO & Digital Marketing',
              description: 'Crawl audits, Schema.org JSON-LD, Core Web Vitals (95+ score), GA4/GTM tracking, and organic growth engineering.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'DevOps, Cloud & CI/CD Automation',
              description: 'GitHub Actions CI/CD pipelines, Docker containers, Linux/Nginx server setup, Cloudflare CDN/SSL, and automated deployments.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Technical Blogging & Developer Content',
              description: 'Engineering deep-dives, architecture tutorials, and product documentation published on Blogsify.',
            },
          },
        ],
      },
    },
    {
      '@type': 'Blog',
      '@id': 'https://blogsify.indevs.in/#blog',
      name: 'Blogsify — Technical Engineering Blog by Rahul Misal',
      url: 'https://blogsify.indevs.in/',
      author: {
        '@id': 'https://www.codesrahul.in/#person',
      },
      description: 'Engineering articles on Next.js, MERN stack, Android Kotlin, Technical SEO, and DevOps CI/CD workflows.',
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.codesrahul.in/#website',
      url: 'https://www.codesrahul.in',
      name: 'CodesRahul',
      alternateName: 'Rahul Misal Portfolio — Top Freelancer, Full-Stack & Technical SEO Specialist in Pune',
      description: 'Official developer portfolio of Rahul Misal (CodesRahul) — Full-Stack Developer, Freelance Web Developer, Technical SEO Specialist, and Android Engineer in Pune, Maharashtra, India.',
      publisher: {
        '@id': 'https://www.codesrahul.in/#person',
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.codesrahul.in/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is Rahul Misal (CodesRahul) and what roles does he cover?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rahul Misal (CodesRahul) is a Pune-based Full Stack Developer, Native Android App Developer, Technical SEO/AEO/GEO & Digital Marketing Specialist, DevOps CI/CD Engineer, and Technical Blogger with 2.5+ years of production experience. Available for full-time roles in Pune or remote worldwide, as well as freelance contracts.',
          },
        },
        {
          '@type': 'Question',
          name: 'What technologies and DevOps CI/CD workflows do you specialize in?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Next.js 15, React, TypeScript, Node.js, Express, MongoDB, PostgreSQL, Kotlin, and Jetpack Compose on the application layer, paired with Docker, GitHub Actions CI/CD pipelines, Linux/Nginx administration, Cloudflare CDN/DNS, and automated zero-downtime deployments.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you handle Technical SEO, AEO, GEO, and Digital Marketing?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rahul implements Schema.org JSON-LD microdata, llms.txt for AI answer engines (AEO/GEO), crawl budget optimization, Core Web Vitals tuning (LCP < 1.5s, CLS < 0.05, INP < 50ms), and analytics instrumentation with GA4, Google Tag Manager, and Search Console—proven by #1 Google Search rankings on UdemyWala.',
          },
        },
        {
          '@type': 'Question',
          name: 'Where does Rahul Misal publish technical blog posts and tutorials?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rahul writes engineering guides on full-stack architecture, Android development, Linux, and SEO on his self-built MERN blogging platform Blogsify (https://blogsify.indevs.in/).',
          },
        },
        {
          '@type': 'Question',
          name: 'How can I hire Rahul Misal for a project or full-time role?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Reach out via codesrahul.in/contact, email codesrahul96@gmail.com, or message on WhatsApp at +91 88051 59425. Immediate joiner for full-time engineering roles and freelance deliverables.',
          },
        },
      ],
    },
    {
      '@type': 'ItemList',
      '@id': 'https://www.codesrahul.in/#projects',
      name: 'Featured Software Engineering Projects by Rahul Misal',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'UdemyWala',
          description: 'High-performance course & coupon platform engineered for search dominance with Schema.org microdata, dynamic sitemaps, HSTS/CSP security, and SWR caching. Ranked #1 globally on Google Search.',
          url: 'https://udemywala.xyz/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'TaskFlow',
          description: 'Enterprise productivity platform with Kanban boards, real-time collaboration via Socket.IO, JWT + Google OAuth, and hardened security architecture.',
          url: 'https://taskflow.indevs.in/',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'Blogsify',
          description: 'Full-featured MERN stack blogging platform with secure JWT authentication, rich text editing, and real-time interaction.',
          url: 'https://blogsify.indevs.in/',
        },
        {
          '@type': 'ListItem',
          position: 4,
          name: 'PlayNox Player',
          description: 'High-performance native Android video player powered by MPV/libmpv with hardware acceleration, Material You dynamic colors, and gesture controls.',
          url: 'https://github.com/CodesRahul96/PlayNox.git',
        },
      ],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`dark ${dmSans.variable} ${spaceGrotesk.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var saved = localStorage.getItem('app-theme') || localStorage.getItem('theme') || 'system';
                  var isDark = saved === 'dark' || (saved === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
                  var root = document.documentElement;
                  if (isDark) {
                    root.classList.add('dark');
                    root.classList.remove('light');
                    root.style.colorScheme = 'dark';
                  } else {
                    root.classList.remove('dark');
                    root.classList.add('light');
                    root.style.colorScheme = 'light';
                  }
                  var meta = document.querySelector('meta[name="theme-color"]');
                  var color = isDark ? '#08080A' : '#FAF9F6';
                  if (!meta) {
                    meta = document.createElement('meta');
                    meta.setAttribute('name', 'theme-color');
                    document.head.appendChild(meta);
                  }
                  meta.setAttribute('content', color);
                } catch (e) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body suppressHydrationWarning className="font-sans bg-night text-chalk antialiased selection:bg-acid selection:text-[#08080A] relative">
        <ThemeProvider>
          <div className="flex flex-col min-h-screen relative">
            <Preloader />
            <Navbar />
            <main className="flex-1 w-full">
              {children}
            </main>
            <Footer />
            <ThemedToaster />
            <PortfolioChatbot />
            <Analytics />
            <SpeedInsights />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
