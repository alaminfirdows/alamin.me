export interface Link {
  id: string;
  label: string;
  url: string;
  icon: string;
  color?: string;
}

export const links: Link[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/alaminfirdows/',
    icon: 'Share2',
    color: 'from-blue-600 to-blue-400',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/alaminfirdows/',
    icon: 'Briefcase',
    color: 'from-blue-700 to-blue-500',
  },
  {
    id: 'twitter',
    label: 'X / Twitter',
    url: 'https://x.com/alaminfirdows',
    icon: 'Bird',
    color: 'from-black to-gray-700',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/alaminfirdows',
    icon: 'Code',
    color: 'from-gray-800 to-gray-600',
  },
  {
    id: 'wordpress',
    label: 'WordPress',
    url: 'https://profiles.wordpress.org/alaminfirdows/',
    icon: 'Rss',
    color: 'from-blue-600 to-blue-400',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/alaminfirdows/',
    icon: 'Camera',
    color: 'from-pink-500 to-purple-600',
  },
  {
    id: 'threads',
    label: 'Threads',
    url: 'https://www.threads.com/@alaminfirdows',
    icon: 'MessageCircle',
    color: 'from-gray-900 to-gray-700',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@alamin_firdows',
    icon: 'Play',
    color: 'from-red-600 to-red-400',
  },
  {
    id: 'portfolio',
    label: 'Portfolio',
    url: 'https://alamin.me/',
    icon: 'Globe',
    color: 'from-emerald-600 to-emerald-400',
  },
  {
    id: 'devto',
    label: 'Dev.to',
    url: 'https://dev.to/alaminfirdows',
    icon: 'BookOpen',
    color: 'from-black to-gray-700',
  },
  {
    id: 'packagist',
    label: 'Packagist',
    url: 'https://packagist.org/packages/alaminfirdows/',
    icon: 'Package',
    color: 'from-blue-500 to-blue-400',
  },
];
