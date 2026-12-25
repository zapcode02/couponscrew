export interface Offer {
  id: string;
  brandName: string;
  brandLogo: string;
  dealUrl: string;
  storeSlug?: string;
  category: string;
  badgeType: string;
  discountValue: string;
  scopeText: string;
  title: string;
  description: string;
  points: string[];
  isVerified: boolean;
  usedCount: string;
  validTill: string;
  isExpiringSoon: boolean;
  code?: string;
  userType?: string;
}

export const PONGAL_OFFERS_DATA: Offer[] = [
  {
    id: 'pg-amazon-1',
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in/',
    storeSlug: 'amazon-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '55%',
    scopeText: 'PONGAL SALE',
    title: 'Amazon Pongal Sale — Up to 55% Off on Electronics & Home Products',
    description: 'Celebrate Pongal with Amazon\'s festive sale — up to 55% off on electronics, kitchen appliances, clothing and gifting.',
    points: [
      'Valid on electronics, kitchen appliances, home and fashion.',
      'Extra bank cashback available on select debit and credit cards.',
      'Free delivery on eligible orders.'
    ],
    isVerified: true,
    usedCount: '8.1k',
    validTill: '20 Jan 2026',
    isExpiringSoon: false,
    code: 'PONGAL55',
    userType: 'All Users'
  },
  {
    id: 'pg-flipkart-1',
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com/',
    storeSlug: 'flipkart-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '65%',
    scopeText: 'FESTIVE DEALS',
    title: 'Flipkart Pongal Deals — Up to 65% Off on Mobiles, Fashion & More',
    description: 'Ring in the harvest festival with Flipkart\'s Pongal sale — up to 65% off on mobiles, fashion, home and kitchen products.',
    points: [
      'Deep discounts on mobile phones, TVs, appliances and fashion.',
      'Extra 10% cashback with Flipkart Axis Bank card.',
      'Free shipping on orders above ₹499.'
    ],
    isVerified: true,
    usedCount: '9.4k',
    validTill: '20 Jan 2026',
    isExpiringSoon: false,
    code: 'FLIPPG65',
    userType: 'All Users'
  },
  {
    id: 'pg-myntra-1',
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com/',
    storeSlug: 'myntra-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '50%',
    scopeText: 'ETHNIC WEAR',
    title: 'Myntra Pongal Sale — Up to 50% Off on South Indian Ethnic Wear',
    description: 'Celebrate Pongal in style — get up to 50% off on sarees, veshtis, traditional jewellery and ethnic wear on Myntra.',
    points: [
      'Best selection of South Indian traditional wear from top brands.',
      'App-exclusive early access deals.',
      'Flat 10% extra off with select bank cards.'
    ],
    isVerified: true,
    usedCount: '6.3k',
    validTill: '20 Jan 2026',
    isExpiringSoon: false,
    code: 'MYNTRAPG',
    userType: 'All Users'
  },
  {
    id: 'pg-bigbasket-1',
    brandName: 'BigBasket',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787277415/bigbasket-logo_w2eevb.webp',
    dealUrl: 'https://www.bigbasket.com/',
    storeSlug: 'bigbasket-coupon-code',
    category: 'GROCERIES',
    badgeType: 'UP TO',
    discountValue: '40%',
    scopeText: 'GROCERIES',
    title: 'BigBasket Pongal Offers — Up to 40% Off on Rice, Jaggery & Festive Groceries',
    description: 'Get all your Pongal essentials — rice, jaggery, sugarcane, ghee and more — at up to 40% off on BigBasket.',
    points: [
      'Valid on Pongal essentials: rice, jaggery, ghee and fresh produce.',
      'Express delivery available in major cities.',
      'Extra cashback on BB Wallet payments.'
    ],
    isVerified: true,
    usedCount: '7.2k',
    validTill: '20 Jan 2026',
    isExpiringSoon: false,
    code: 'BBPONGAL',
    userType: 'All Users'
  },
  {
    id: 'pg-swiggy-1',
    brandName: 'Swiggy',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp',
    dealUrl: 'https://www.swiggy.com/',
    storeSlug: 'swiggy-coupon-code',
    category: 'FOOD',
    badgeType: 'UP TO',
    discountValue: '35%',
    scopeText: 'FESTIVE FOOD',
    title: 'Swiggy Pongal Offers — Up to 35% Off on South Indian Food Orders',
    description: 'Order pongal, kozhukattai, payasam and other traditional festive dishes on Swiggy at up to 35% off this Pongal.',
    points: [
      'Valid on festive South Indian food orders from partner restaurants.',
      'Extra cashback on Swiggy app orders.',
      'Free delivery available on select restaurants.'
    ],
    isVerified: true,
    usedCount: '5.8k',
    validTill: '20 Jan 2026',
    isExpiringSoon: false,
    code: 'SWIGGYPG',
    userType: 'All Users'
  },
]
