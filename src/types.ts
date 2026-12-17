export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  image: string;
  category: string;
  tags: string[];
  colorway: string;
  description: string;
  isStudioCutout?: boolean;
}

export interface HeroSlide {
  id: string;
  titleTop: string;
  titleBottom: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  targetCategory: FilterCategory;
  productId: string;
  hasRockBackdrop?: boolean;
  maskLeftSplit?: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export type FilterCategory =
  | 'all'
  | 'new-in'
  | 'featured'
  | 'winter-sale'
  | 'mens'
  | 'womens';

export type InfoTopic =
  | 'contact'
  | 'shipping'
  | 'returns'
  | 'faqs'
  | 'track-order'
  | 'our-story'
  | 'blog'
  | 'careers'
  | 'press'
  | 'privacy'
  | 'terms';
