export default function manifest() {
  return {
    name: 'Rahul Misal — CodesRahul',
    short_name: 'CodesRahul',
    description: 'Portfolio & Engineering Services of Rahul Misal — Full Stack, Android, Technical SEO & DevOps Engineer in Pune, India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#08080A',
    theme_color: '#C7F464',
    icons: [
      {
        src: '/logo.svg?v=2',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/icon-192.png?v=2',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable any',
      },
      {
        src: '/icon-512.png?v=2',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable any',
      },
      {
        src: '/logo.png?v=2',
        sizes: '96x96',
        type: 'image/png',
      },
    ],
  };
}
