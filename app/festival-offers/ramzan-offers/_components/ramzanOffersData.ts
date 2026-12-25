export interface Offer {
  id: string;
  title: string;
  description: string;
  discountValue: string;
  badgeType?: string;
  scopeText: string;
  category: string;
  isVerified: boolean;
  brandName: string;
  brandLogo: string;
  dealUrl: string;
  storeSlug?: string;
  validTill: string;
  points?: string[];
}

export const RAMZAN_OFFERS_DATA: Offer[] = [
  {
    id: 'rz-amazon-1',
    title: 'Amazon Ramzan Sale — Up to 70% OFF on Fashion, Food & More',
    description: 'Amazon India runs a dedicated Ramzan sale with discounts on ethnic wear, dry fruits, dates, perfumes, home decor and festive essentials.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Ramzan Sale',
    category: 'Fashion & Food',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '21 Mar 2026',
    points: ['Up to 70% off on ethnic wear and kurtas', 'Extra bank discounts available', 'Free delivery on eligible orders', 'Deals on dates, dry fruits and Ramzan essentials'],
  },
  {
    id: 'rz-flipkart-1',
    title: 'Flipkart Ramzan Offers — Up to 65% OFF on Ethnic Wear & Electronics',
    description: 'Flipkart features special Ramzan and Eid collection discounts on men\'s and women\'s ethnic wear, perfumes, home furnishings and electronics.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'Eid Sale',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '21 Mar 2026',
    points: ['Up to 65% off on ethnic kurtas and sherwanis', 'Special Eid collection launch discounts', 'Extra 10% cashback with select bank cards', 'Free delivery above ₹499'],
  },
  {
    id: 'rz-myntra-1',
    title: 'Myntra Eid Edit — Up to 60% OFF on Ethnic Wear & Festive Fashion',
    description: 'Myntra curates a special Eid Edit featuring ethnic wear, occasion dresses, modest fashion and festive accessories with up to 60% off.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Eid Edit',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '21 Mar 2026',
    points: ['Curated Eid ethnic wear collection', 'Up to 60% off on sarees, kurtas and sherwanis', 'Extra discount with Myntra Insider', 'Free returns on select items'],
  },
  {
    id: 'rz-swiggy-1',
    title: 'Swiggy Ramzan Offers — Up to 50% OFF on Iftar & Sehri Orders',
    description: 'Swiggy partners with biryani, kebab and Mughlai cuisine restaurants for special Ramzan discounts on Iftar and Sehri meal orders.',
    discountValue: '50%',
    badgeType: 'UP TO',
    scopeText: 'Iftar Deals',
    category: 'Food & Dining',
    isVerified: true,
    brandName: 'Swiggy',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787537869/swiggy-logo_n32rt9.webp',
    dealUrl: 'https://www.swiggy.com',
    storeSlug: 'swiggy-coupon-code',
    validTill: '21 Mar 2026',
    points: ['Special Ramzan restaurant deals', 'Up to 50% off on biryani, kebabs and Mughlai cuisine', 'Free delivery on first Ramzan order', 'Extra cashback with Swiggy One membership'],
  },
  {
    id: 'rz-zomato-1',
    title: 'Zomato Ramzan Deals — Up to 40% OFF on Iftar Orders',
    description: 'Zomato features special Ramzan and Eid food deals with discounts on biryani, haleem, korma and other festive dishes from top restaurants.',
    discountValue: '40%',
    badgeType: 'UP TO',
    scopeText: 'Ramzan Food',
    category: 'Food & Dining',
    isVerified: true,
    brandName: 'Zomato',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787277415/zomato-logo_hldimf.webp',
    dealUrl: 'https://www.zomato.com',
    storeSlug: 'zomato-coupon-code',
    validTill: '21 Mar 2026',
    points: ['Ramzan special restaurant listings', 'Up to 40% off on biryani and kebab orders', 'Extra discount with Zomato Gold membership', 'Late-night Iftar delivery available'],
  },
];
