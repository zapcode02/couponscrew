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

export const OMGSALE_OFFERS_DATA: Offer[] = [
  {
    id: 'omg-meesho-1',
    title: 'Meesho OMG Sale — Up to 80% OFF on Fashion, Home & Lifestyle',
    description: 'Meesho OMG Sale is Meesho\'s flagship sale event with up to 80% off on fashion, ethnic wear, home decor and lifestyle products. Runs multiple times a year.',
    discountValue: '80%',
    badgeType: 'UP TO',
    scopeText: 'OMG Sale',
    category: 'Fashion & Home',
    isVerified: true,
    brandName: 'Meesho',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/meesho-logo_x9qrtw.webp',
    dealUrl: 'https://www.meesho.com',
    storeSlug: 'meesho-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Flagship Meesho sale event', 'Up to 80% off on ethnic wear and home products', 'Daily deal unlocks throughout the sale', 'Free delivery on most orders'],
  },
  {
    id: 'omg-amazon-1',
    title: 'Amazon OMG Sale Deals — Up to 70% OFF on Electronics & Fashion',
    description: 'Amazon India offers special deals timed around Meesho OMG Sale with up to 70% off on mobiles, fashion and home products.',
    discountValue: '70%',
    badgeType: 'UP TO',
    scopeText: 'Sale Deals',
    category: 'Electronics',
    isVerified: true,
    brandName: 'Amazon',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786210525/amazon-logo_snb5za.jpg',
    dealUrl: 'https://www.amazon.in',
    storeSlug: 'amazon-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Up to 70% off on electronics and fashion', 'Extra bank card discounts available', 'Free delivery on eligible orders', 'Lightning deals refresh every few hours'],
  },
  {
    id: 'omg-flipkart-1',
    title: 'Flipkart OMG Deals — Up to 75% OFF on Mobiles & Home',
    description: 'Flipkart runs competing sales during Meesho OMG Sale periods with up to 75% off on mobiles, fashion and home goods.',
    discountValue: '75%',
    badgeType: 'UP TO',
    scopeText: 'OMG Deals',
    category: 'Mobiles & Home',
    isVerified: true,
    brandName: 'Flipkart',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/flipkart-logo_dyngc1.webp',
    dealUrl: 'https://www.flipkart.com',
    storeSlug: 'flipkart-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Up to 75% off on mobiles and smartphones', 'Extra 10% cashback with Flipkart Axis Bank card', 'Free delivery above ₹499', 'Exchange offers on old mobiles'],
  },
  {
    id: 'omg-myntra-1',
    title: 'Myntra OMG Sale Offers — Up to 65% OFF on Fashion',
    description: 'Myntra runs fashion sales during the OMG Sale period with up to 65% off on clothing, footwear and accessories.',
    discountValue: '65%',
    badgeType: 'UP TO',
    scopeText: 'Fashion Deals',
    category: 'Fashion',
    isVerified: true,
    brandName: 'Myntra',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1786929943/myntra-logo_lbdivn.webp',
    dealUrl: 'https://www.myntra.com',
    storeSlug: 'myntra-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Up to 65% off on top fashion brands', 'Extra discount with Myntra Insider status', 'Free delivery on orders above ₹799', 'Easy 30-day returns'],
  },
  {
    id: 'omg-nykaa-1',
    title: 'Nykaa OMG Sale Deals — Up to 60% OFF on Beauty',
    description: 'Nykaa runs beauty sale events during the OMG Sale season with up to 60% off on skincare, makeup and personal care products.',
    discountValue: '60%',
    badgeType: 'UP TO',
    scopeText: 'Beauty Deals',
    category: 'Beauty & Skincare',
    isVerified: true,
    brandName: 'Nykaa',
    brandLogo: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1787405831/nykaa-logo_et8g79.webp',
    dealUrl: 'https://www.nykaa.com',
    storeSlug: 'nykaa-coupon-code',
    validTill: '31 Dec 2026',
    points: ['Up to 60% off on beauty and skincare', 'Free samples with every order', 'Extra 15% off with verified promo codes', 'Genuine products with brand warranties'],
  },
];
