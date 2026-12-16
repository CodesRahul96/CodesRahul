export const metadata = {
  title: 'Contact Rahul Misal — Hire Full Stack, Android, SEO & DevOps Engineer | Pune',
  description: 'Send a project inquiry via Email or WhatsApp, or hire Rahul Misal for full-time engineering roles, Next.js/MERN builds, Kotlin Android apps, Technical SEO/AEO/GEO audits, and DevOps CI/CD pipelines.',
  keywords: [
    'Hire Full Stack Developer Pune',
    'Hire Technical SEO AEO Specialist Pune',
    'Hire DevOps CI CD Engineer Pune',
    'Hire Android Developer India',
    'Contact CodesRahul',
  ],
  alternates: {
    canonical: 'https://www.codesrahul.in/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codesrahul.in/contact',
    title: 'Contact Rahul Misal — Full Stack, Android, SEO & DevOps Engineer',
    description: 'Reach out via Email or WhatsApp for software engineering, Technical SEO/AEO/GEO, Digital Marketing, and DevOps CI/CD work in Pune or remote worldwide.',
    siteName: 'CodesRahul',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Contact Rahul Misal — CodesRahul',
      },
    ],
  },
};

const contactBreadcrumb = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.codesrahul.in',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Contact',
      item: 'https://www.codesrahul.in/contact',
    },
  ],
};

export default function ContactLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactBreadcrumb) }}
      />
      {children}
    </>
  );
}
