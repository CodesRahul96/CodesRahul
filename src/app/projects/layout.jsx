export const metadata = {
  title: 'Projects — Full Stack, Android, Technical SEO & Linux Systems | CodesRahul',
  description: 'Shipped Next.js platforms, #1 Google-ranked search systems, real-time Socket.IO apps, native Kotlin Android apps, and Linux desktop tools built by Rahul Misal (CodesRahul).',
  keywords: [
    'MERN Stack Projects',
    'Technical SEO AEO Portfolio',
    'UdemyWala Google Rank 1',
    'TaskFlow Kanban',
    'Android Kotlin Apps',
    'OMEN Space Linux Rust',
    'CodesRahul Projects',
  ],
  alternates: {
    canonical: 'https://www.codesrahul.in/projects',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codesrahul.in/projects',
    title: 'Projects — Full Stack, Android, SEO & Linux Systems | Rahul Misal',
    description: 'Explore production Next.js platforms, Google #1 ranked web apps, native Android applications, and Linux tools engineered by Rahul Misal.',
    siteName: 'CodesRahul',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Rahul Misal Engineering Projects Showcase',
      },
    ],
  },
};

const projectsBreadcrumb = {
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
      name: 'Projects',
      item: 'https://www.codesrahul.in/projects',
    },
  ],
};

export default function ProjectsLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsBreadcrumb) }}
      />
      {children}
    </>
  );
}
