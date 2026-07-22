export const socialLinks = [
  {
    id: 1,
    name: 'GitHub',
    url: 'https://github.com/hirakjyoti08',
    icon: 'GitBranch',
    label: 'View my code on GitHub',
    color: 'hover:text-gray-900 dark:hover:text-gray-100',
  },
  {
    id: 2,
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/hirakjyoti-talukdar/',
    icon: 'GitFork',
    label: 'Connect professionally on LinkedIn',
    color: 'hover:text-blue-600 dark:hover:text-blue-400',
  },
  {
    id: 3,
    name: 'Email',
    url: 'mailto:work.hirakk@gmail.com',
    icon: 'Mail',
    label: 'Send me an email',
    color: 'hover:text-red-500 dark:hover:text-red-400',
  },
  {
    id: 4,
    name: 'YouTube',
    url: 'https://www.youtube.com/@hirakjyotishares',
    icon: 'Youtube',
    label: 'Watch my videos on YouTube',
    color: 'hover:text-red-600 dark:hover:text-red-400',
  },
{
    id: 5,
    name: 'LeetCode',
    url: 'https://leetcode.com/u/hirakthecoder/',
    icon: 'Terminal',
    label: 'View my LeetCode profile',
    color: 'hover:text-orange-500 dark:hover:text-orange-400',
  },
];

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Resume', href: '/resume' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = {
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Resume', href: '/resume' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
  ],
  social: socialLinks.map(({ name, url, icon }) => ({ name, url, icon })),
};