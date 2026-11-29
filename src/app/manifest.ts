import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'REPLOG — Training Journal',
    short_name: 'REPLOG',
    description: 'A personal workout journal and performance tracker.',
    start_url: '/dashboard',
    display: 'standalone',
    background_color: '#101210',
    theme_color: '#101210',
  };
}
