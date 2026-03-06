export interface Product {
  id: string;
  name: string;
  collection: string;
  price: number;
  image: string;
  description: string;
  gridSpan?: 'col-span-1' | 'col-span-2';
  height?: string;
}

export interface NavItem {
  label: string;
  path: string;
}

export interface BespokeInquiry {
  name: string;
  email: string;
  story: string;
  budget?: string;
}