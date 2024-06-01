import { findCategories, findTags } from '~/utils/blog';
import { getAsset, getBlogPermalink, getPermalink } from './utils/permalinks';

const allTags = await findTags();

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
      links: allTags.map(({ slug, title }) => ({ text: title, href: getPermalink(slug, 'tag') })),
    },
    {
      text: 'Blog',
      href: getBlogPermalink(),
    },
  ],
};

const allCategories = await findCategories();

export const footerData = {
  links: [
    {
      title: 'Où aller',
      links: allCategories.map(({ slug, title }) => ({ text: title, href: getPermalink(slug, 'category') })),
    },
    {
      title: 'Combien de temps',
      links: [
        { text: '1 semaine', href: getBlogPermalink() },
        { text: '1 jour', href: getBlogPermalink() },
        { text: '1 week-end', href: getBlogPermalink() },
        { text: '3 heures', href: getBlogPermalink() },
      ],
    },
  ],
  secondaryLinks: [
    // { text: 'Terms', href: getPermalink('/terms') },
    // { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/mle-moni' },
  ],
  footNote: `
    Fait avec ❤️ par <a class="text-blue-600 underline dark:text-muted" href="https://mle-moni.fr//"> Mayeul</a> · Tous droits réservés.
  `,
};
