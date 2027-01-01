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

export const FARIDABAD_OFFERS: CityOffer[] = [
  {
    id: 'amazon-top-deal',
    discountTop: 'UP TO',
    discountValue: '70%',
    discountBottom: 'OFF',
    discountSub: 'ELECTRONICS & MORE',
    categoryTag: 'ELECTRONICS',
    verified: true,
    title: 'Amazon City Sale — Up to 70% Off on Top Brands',
    description:
      'Shop Amazon deals and save up to 70% on electronics, fashion, home essentials, and more from top brands.',
    storeName: 'amazon',
    dealHref: '/deals',
    storeHref: '/stores',
    details: [
      'Valid on select categories including Electronics, Home & Kitchen, and Fashion.',
      'No minimum order value required on select featured deals.',
      'Extra bank card discounts may apply at checkout.',
    ],
  },
]
