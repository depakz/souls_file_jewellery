import { NavItem, Product } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'The Origin', path: '/' },
  { label: 'The Collections', path: '/collections' },
  { label: 'The Soul Studio', path: '/bespoke' },
  { label: 'The Ledger', path: '/journal' },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Ethereal Band',
    collection: 'Radiance Series',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop',
    description: 'A vessel for light, forged in ethical gold.',
    gridSpan: 'col-span-1',
    height: 'h-64'
  },
  {
    id: '2',
    name: 'Ancestral Pendant',
    collection: 'The Ancestral Line',
    price: 3400,
    image: 'https://images.unsplash.com/photo-1599643478518-17488fbbcd75?q=80&w=1974&auto=format&fit=crop',
    description: 'Carrying the weight of memory.',
    gridSpan: 'col-span-1',
    height: 'h-96'
  },
  {
    id: '3',
    name: 'Solar Signet',
    collection: 'Radiance Series',
    price: 2800,
    image: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=1962&auto=format&fit=crop',
    description: 'Power manifest in material form.',
    gridSpan: 'col-span-2',
    height: 'h-80'
  },
  {
    id: '4',
    name: 'Lunar Tear',
    collection: 'Celestial Series',
    price: 1850,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1974&auto=format&fit=crop',
    description: 'A drop of moonlight captured in opal.',
    gridSpan: 'col-span-1',
    height: 'h-72'
  },
  {
    id: '5',
    name: 'Void Earring',
    collection: 'The Void',
    price: 950,
    image: 'https://images.unsplash.com/photo-1635767798638-3e2523c01e39?q=80&w=1974&auto=format&fit=crop',
    description: 'Embracing the beauty of absence.',
    gridSpan: 'col-span-1',
    height: 'h-64'
  }
];