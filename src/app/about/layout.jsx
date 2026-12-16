export const metadata = {
  title: 'About Rahul Misal — Full Stack, Android, Technical SEO & DevOps Engineer | Pune',
  description: 'Background, engineering experience, and skills of Rahul Misal (CodesRahul) — Full Stack Developer, Native Android Engineer, Technical SEO/AEO/GEO & Digital Marketing Specialist, DevOps CI/CD Engineer, and Tech Blogger in Pune, India.',
  keywords: [
    'Rahul Misal Biography',
    'Full Stack Engineer Pune',
    'Technical SEO AEO GEO Specialist Pune',
    'DevOps CI CD Engineer Pune',
    'Android Kotlin Engineer Pune',
    'Tech Blogger Blogsify',
    'CodesRahul About',
  ],
  alternates: {
    canonical: 'https://www.codesrahul.in/about',
  },
  openGraph: {
    type: 'profile',
    locale: 'en_US',
    url: 'https://www.codesrahul.in/about',
    title: 'About Rahul Misal — Full Stack, Android, SEO & DevOps Engineer',
    description: '2.5+ years building Next.js/MERN platforms, Kotlin Android apps, automated CI/CD pipelines, and search-optimized growth systems.',
    siteName: 'CodesRahul',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'About Rahul Misal — Full Stack, Android, Technical SEO & DevOps Engineer',
      },
    ],
  },
};

const aboutBreadcrumb = {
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
      name: 'About',
      item: 'https://www.codesrahul.in/about',
    },
  ],
};

export default function AboutLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutBreadcrumb) }}
      />
      {children}
    </>
  );
}
