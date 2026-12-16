export const metadata = {
  title: 'Services — Full Stack, Android, Technical SEO, DevOps CI/CD & Digital Marketing',
  description:
    'Full stack Next.js and MERN web development, native Kotlin Android apps, Technical SEO/AEO/GEO, digital marketing analytics, DevOps CI/CD pipelines, and technical blogging.',
  keywords: [
    'Next.js Full Stack Services Pune',
    'Kotlin Android App Development',
    'Technical SEO AEO GEO Audits',
    'DevOps GitHub Actions Docker CI CD',
    'Digital Marketing GA4 GTM Setup',
    'Technical Blogging Developer Content',
  ],
  alternates: {
    canonical: 'https://www.codesrahul.in/services',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codesrahul.in/services',
    title: 'Services — Full Stack, Android, Technical SEO & DevOps CI/CD | CodesRahul',
    description:
      'Production engineering across Next.js, Kotlin Android, Technical SEO/AEO/GEO, GA4/GTM digital marketing, and GitHub Actions/Docker CI/CD.',
    siteName: 'CodesRahul',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'CodesRahul Engineering & SEO Services',
      },
    ],
  },
};

const servicesBreadcrumb = {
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
      name: 'Services',
      item: 'https://www.codesrahul.in/services',
    },
  ],
};

export default function ServicesLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesBreadcrumb) }}
      />
      {children}
    </>
  );
}
