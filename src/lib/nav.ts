import type { ReactElement } from 'react';
import { SERVICE_ICONS } from '@/lib/service-icons';

// Slim copies of the service list and the Connecticut towns we serve, for the header menus.
// Navbar is a client component, so importing cities.ts / services.tsx
// would ship every page's intro and FAQ copy to every visitor. tests/nav-links.spec.ts
// fails if these drift from the source lists, so add new pages there first.

export interface NavItem {
  label: string;
  href: string;
  description?: string;
  icon?: ReactElement;
}

export interface TownItem {
  label: string;
  /** Omitted for towns we serve that don't have their own page yet. */
  href?: string;
}

export interface NavGroup {
  heading: string;
  /** Short status label shown beside the heading, e.g. 'High demand'. */
  badge?: string;
  items: TownItem[];
}

export const NAV_SERVICES: NavItem[] = [
  {
    label: 'Refrigerator Repair',
    href: '/services/refrigerator-repair',
    icon: SERVICE_ICONS['refrigerator-repair'],
    description: 'French-door, side-by-side, top and bottom freezer',
  },
  {
    label: 'Washer Repair',
    href: '/services/washer-repair',
    icon: SERVICE_ICONS['washer-repair'],
    description: 'Front-load and top-load, every major brand',
  },
  {
    label: 'Dryer Repair',
    href: '/services/dryer-repair',
    icon: SERVICE_ICONS['dryer-repair'],
    description: 'Gas and electric, vented and ventless',
  },
  {
    label: 'Dishwasher Repair',
    href: '/services/dishwasher-repair',
    icon: SERVICE_ICONS['dishwasher-repair'],
    description: 'Built-in and portable, every major brand',
  },
  {
    label: 'Oven & Stove Repair',
    href: '/services/oven-range-repair',
    icon: SERVICE_ICONS['oven-range-repair'],
    description: 'Gas and electric stoves, ranges, and wall ovens',
  },
  {
    label: 'Microwave Repair',
    href: '/services/microwave-repair',
    icon: SERVICE_ICONS['microwave-repair'],
    description: 'Over-the-range, built-in, and drawer microwaves',
  },
  {
    label: 'More Appliances',
    href: '/services/more-appliances',
    icon: SERVICE_ICONS['more-appliances'],
    description: 'Freezer, ice maker, cooktop',
  },
];

const ct = (label: string, slug: string): TownItem => ({ label, href: `/${slug}` });
// A town in SERVICE_AREAS with no page yet. Swap to ct() once its page exists.
const town = (label: string): TownItem => ({ label });

export const NAV_LOCATIONS: NavGroup[] = [
  {
    heading: 'Greater New Haven',
    items: [
      ct('New Haven', 'new-haven'),
      ct('Hamden', 'hamden'),
      ct('West Haven', 'west-haven'),
      ct('East Haven', 'east-haven'),
      ct('North Haven', 'north-haven'),
      ct('Woodbridge', 'woodbridge'),
      ct('Orange', 'orange'),
      ct('Bethany', 'bethany'),
      ct('Branford', 'branford'),
      ct('Milford', 'milford'),
      ct('Shelton', 'shelton'),
      ct('Derby', 'derby'),
      ct('Ansonia', 'ansonia'),
      ct('Naugatuck', 'naugatuck'),
      ct('Cheshire', 'cheshire'),
      ct('Meriden', 'meriden'),
      ct('Wallingford', 'wallingford'),
      town('Waterbury'),
      town('Wolcott'),
      town('Prospect'),
      town('Beacon Falls'),
      town('Oxford'),
      town('Seymour'),
      town('Monroe'),
      town('Trumbull'),
      town('Stratford'),
      town('North Branford'),
      town('Guilford'),
      town('Madison'),
    ],
  },
  {
    heading: 'Greater Hartford',
    badge: 'High demand',
    items: [
      ct('Hartford', 'hartford'),
      ct('West Hartford', 'west-hartford'),
      ct('New Britain', 'new-britain'),
      ct('Newington', 'newington'),
      town('Bristol'),
      town('Southington'),
      town('Plainville'),
      town('Farmington'),
      town('Berlin'),
      town('Middletown'),
      town('Durham'),
    ],
  },
];
