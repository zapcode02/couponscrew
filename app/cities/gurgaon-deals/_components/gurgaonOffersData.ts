export interface CityOffer {
  id: string
  discountTop: string
  discountValue: string
  discountBottom: string
  discountSub: string
  categoryTag: string
  verified: boolean
  title: string
  description: string
  storeName: string
  dealHref: string
  storeHref: string
  details: string[]
}

export const GURGAON_OFFERS: CityOffer[] = [
  {
    id: 'myntra-top-deal',
    discountTop: 'UP TO',
    discountValue: '70%',
    discountBottom: 'OFF',
    discountSub: 'FASHION & LIFESTYLE',
    categoryTag: 'FASHION',
    verified: true,
    title: 'Myntra City Sale — Up to 70% Off on Top Fashion Brands',
    description:
      'Shop Myntra deals and save up to 70% on fashion, footwear, accessories, and lifestyle products from top brands.',
    storeName: 'myntra',
    dealHref: '/deals',
    storeHref: '/stores',
    details: [
      'Valid on select categories including Clothing, Footwear, and Accessories.',
      'No minimum order value required on select featured deals.',
      'Extra bank card discounts may apply at checkout.',
    ],
  },
]
