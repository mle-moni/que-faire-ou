import { getAsset, getBlogPermalink, getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Villes',
      links: [
        {
          text: 'Paris',
          href: getPermalink('paris', 'category'),
        },
      ],
    },
    {
      text: 'Tags',
      links: [
        {
          text: 'Mes top 10',
          href: getPermalink('top-10', 'tag'),
        },
      ],
    },
    {
      text: 'Blog',
      links: [
        {
          text: 'Blog List',
          href: getBlogPermalink(),
        },
        {
          text: '10 monuments à voir à Paris',
          href: getPermalink('10-monuments-a-voir-a-paris', 'post'),
        },
      ],
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Features', href: '#' },
        { text: 'Security', href: '#' },
        { text: 'Team', href: '#' },
        { text: 'Enterprise', href: '#' },
        { text: 'Customer stories', href: '#' },
        { text: 'Pricing', href: '#' },
        { text: 'Resources', href: '#' },
      ],
    },
    {
      title: 'Combien de temps',
      links: [
        { text: '1 semaine', href: '#' },
        { text: '1 jour', href: '#' },
        { text: '3 heures', href: '#' },
      ],
    },
    {
      title: 'Où aller',
      links: [
        { text: 'Paris', href: '#' },
        { text: 'Londres', href: '#' },
        { text: 'Lyon', href: '#' },
        { text: 'Marseille', href: '#' },
        { text: 'Montpellier', href: '#' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/mle-moni' },
  ],
  footNote: `
    Fait avec ❤️ par <a class="text-blue-600 underline dark:text-muted" href="https://mle-moni.fr//"> Mayeul</a> · Tous droits réservés.
  `,
};
