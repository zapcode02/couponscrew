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

export const UGADI_OFFERS_DATA: Offer[] = [
  {
    id: 'ug-amazon-1',
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in/',
    storeSlug: 'amazon-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '50%',
    scopeText: 'UGADI SALE',
    title: 'Amazon Ugadi Sale — Up to 50% Off on Electronics & Home Products',
    description: 'Celebrate the Telugu and Kannada New Year with Amazon\'s Ugadi sale — up to 50% off on electronics, home products, clothing and gifts.',
    points: [
      'Valid on electronics, home decor, clothing and gifting categories.',
      'Extra bank cashback available on select cards.',
      'Free delivery on eligible orders.'
    ],
    isVerified: true,
    usedCount: '7.3k',
    validTill: '25 Mar 2026',
    isExpiringSoon: false,
    code: 'UGADI50',
    userType: 'All Users'
  },
  {
    id: 'ug-flipkart-1',
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com/',
    storeSlug: 'flipkart-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '60%',
    scopeText: 'FESTIVE OFFERS',
    title: 'Flipkart Ugadi Deals — Up to 60% Off on Fashion & Electronics',
    description: 'Ring in Ugadi with Flipkart\'s festive sale — up to 60% off on ethnic wear, electronics and home essentials.',
    points: [
      'Valid on ethnic wear, mobile phones, appliances and more.',
      'Extra 10% cashback with Flipkart Axis Bank card.',
      'Free shipping on orders above ₹499.'
    ],
    isVerified: true,
    usedCount: '6.5k',
    validTill: '25 Mar 2026',
    isExpiringSoon: false,
    code: 'FLIPUG60',
    userType: 'All Users'
  },
  {
    id: 'ug-myntra-1',
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com/',
    storeSlug: 'myntra-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '55%',
    scopeText: 'ETHNIC WEAR',
    title: 'Myntra Ugadi Sale — Up to 55% Off on Ethnic & Traditional Wear',
    description: 'Celebrate Ugadi in style — get up to 55% off on sarees, salwar suits, dhotis and traditional ethnic wear on Myntra.',
    points: [
      'Wide range of South Indian ethnic wear from top brands.',
      'App-exclusive early access deals.',
      'Flat 10% extra off with select bank cards.'
    ],
    isVerified: true,
    usedCount: '5.8k',
    validTill: '25 Mar 2026',
    isExpiringSoon: false,
    code: 'MYNTRAUG',
    userType: 'All Users'
  },
  {
    id: 'ug-nykaa-1',
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com/',
    storeSlug: 'nykaa-coupon-code',
    category: 'BEAUTY',
    badgeType: 'UP TO',
    discountValue: '45%',
    scopeText: 'BEAUTY & GROOMING',
    title: 'Nykaa Ugadi Offers — Up to 45% Off on Beauty & Grooming Products',
    description: 'Look your best this Ugadi — Nykaa\'s festive sale offers up to 45% off on skincare, makeup, haircare and fragrances.',
    points: [
      'Discounts across skincare, makeup, haircare and fragrances.',
      'Extra cashback on Nykaa app orders.',
      'Free shipping on orders above ₹999.'
    ],
    isVerified: true,
    usedCount: '4.2k',
    validTill: '25 Mar 2026',
    isExpiringSoon: false,
    code: 'NYKUG45',
    userType: 'All Users'
  },
  {
    id: 'ug-zomato-1',
    brandName: 'Zomato',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787277415/zomato-logo_hldimf.webp',
    dealUrl: 'https://www.zomato.com/',
    storeSlug: 'zomato-coupon-code',
    category: 'FOOD',
    badgeType: 'UP TO',
    discountValue: '40%',
    scopeText: 'FESTIVE FOOD',
    title: 'Zomato Ugadi Offers — Up to 40% Off on Festive Food Orders',
    description: 'Order traditional Ugadi dishes, pachadi sweets and festive food on Zomato and save up to 40% this Telugu New Year.',
    points: [
      'Valid on festive food orders from partner restaurants.',
      'Extra cashback on Zomato app orders.',
      'Free delivery available on select restaurants.'
    ],
    isVerified: true,
    usedCount: '5.1k',
    validTill: '25 Mar 2026',
    isExpiringSoon: false,
    code: 'ZOMATOUG',
    userType: 'All Users'
  },
]
