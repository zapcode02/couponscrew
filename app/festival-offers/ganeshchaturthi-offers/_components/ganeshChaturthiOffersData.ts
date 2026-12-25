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

export const GANESHCHATURTHI_OFFERS_DATA: Offer[] = [
  {
    id: 'gc-amazon-1',
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in/',
    storeSlug: 'amazon-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '60%',
    scopeText: 'FESTIVE SALE',
    title: 'Amazon Ganesh Chaturthi Sale — Up to 60% Off on Top Products',
    description: 'Celebrate Ganesh Chaturthi with Amazon\'s festive sale — up to 60% off on electronics, home decor, puja essentials and more.',
    points: [
      'Valid on a wide range of festive and everyday categories.',
      'Extra bank cashback available on select debit and credit cards.',
      'Free delivery on eligible orders.'
    ],
    isVerified: true,
    usedCount: '9.8k',
    validTill: '20 Sep 2026',
    isExpiringSoon: false,
    code: 'GANESH60',
    userType: 'All Users'
  },
  {
    id: 'gc-flipkart-1',
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com/',
    storeSlug: 'flipkart-coupon-code',
    category: 'ELECTRONICS',
    badgeType: 'UP TO',
    discountValue: '70%',
    scopeText: 'FESTIVE DEALS',
    title: 'Flipkart Ganesh Chaturthi Deals — Up to 70% Off on Electronics & Fashion',
    description: 'Shop Flipkart\'s Ganesh Chaturthi sale for up to 70% off on mobiles, electronics, fashion and home products.',
    points: [
      'Deep discounts on mobiles, TVs, appliances, fashion and more.',
      'Extra 10% cashback with Flipkart Axis Bank card.',
      'Free shipping on orders above ₹499.'
    ],
    isVerified: true,
    usedCount: '12.1k',
    validTill: '20 Sep 2026',
    isExpiringSoon: false,
    code: 'FLIPGC70',
    userType: 'All Users'
  },
  {
    id: 'gc-myntra-1',
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com/',
    storeSlug: 'myntra-coupon-code',
    category: 'FASHION',
    badgeType: 'UP TO',
    discountValue: '65%',
    scopeText: 'ETHNIC WEAR',
    title: 'Myntra Ganesh Chaturthi Sale — Up to 65% Off on Ethnic & Festive Wear',
    description: 'Get up to 65% off on ethnic wear, kurtas, sarees, sherwanis and festive fashion on Myntra this Ganesh Chaturthi.',
    points: [
      'Best selection of ethnic wear from top brands.',
      'App-exclusive early access for Myntra Insider members.',
      'Flat 10% extra off with select bank cards.'
    ],
    isVerified: true,
    usedCount: '8.9k',
    validTill: '20 Sep 2026',
    isExpiringSoon: false,
    code: 'MYNTRAGC',
    userType: 'All Users'
  },
  {
    id: 'gc-nykaa-1',
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com/',
    storeSlug: 'nykaa-coupon-code',
    category: 'BEAUTY',
    badgeType: 'UP TO',
    discountValue: '50%',
    scopeText: 'BEAUTY & SKINCARE',
    title: 'Nykaa Ganesh Chaturthi Offers — Up to 50% Off on Beauty & Skincare',
    description: 'Celebrate Ganesh Chaturthi with Nykaa\'s festive beauty sale — up to 50% off on makeup, skincare, haircare and fragrances.',
    points: [
      'Discounts across skincare, makeup, haircare and fragrances.',
      'Extra cashback on Nykaa app orders.',
      'Free shipping on orders above ₹999.'
    ],
    isVerified: true,
    usedCount: '5.4k',
    validTill: '20 Sep 2026',
    isExpiringSoon: false,
    code: 'NYKGC50',
    userType: 'All Users'
  },
  {
    id: 'gc-swiggy-1',
    brandName: 'Swiggy',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp',
    dealUrl: 'https://www.swiggy.com/',
    storeSlug: 'swiggy-coupon-code',
    category: 'FOOD',
    badgeType: 'UP TO',
    discountValue: '40%',
    scopeText: 'FOOD & SWEETS',
    title: 'Swiggy Ganesh Chaturthi Offers — Up to 40% Off on Festive Food Orders',
    description: 'Order modak, prasad sweets and festive food on Swiggy and save up to 40% off this Ganesh Chaturthi.',
    points: [
      'Valid on festive sweets, prasad items and regular food orders.',
      'Extra cashback on Swiggy app orders.',
      'Free delivery available on select restaurants.'
    ],
    isVerified: true,
    usedCount: '6.7k',
    validTill: '20 Sep 2026',
    isExpiringSoon: false,
    code: 'SWIGGYGC',
    userType: 'All Users'
  },
]
