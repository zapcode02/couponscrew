export interface Coupon {
  id: string;
  badge: string;
  badgeType: string;
  badgeColor: string;
  color: string;
  type: string;
  title: string;
  description: string;
  points: string[];
  code: string;
  verified: string;
  userType: string;
  validTill: string;
}

export const QNT_SPORT_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '24.38% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Coupon Code – Save 24.38% on ISO Ripped Whey Isolate Protein',
    description: 'Get 24.38% off on ISO Ripped Whey Isolate Protein Strawberry Banana 2 KG for a limited time.',
    points: [
      'Buy ISO Ripped Whey Isolate Protein (Strawberry Banana, 2 KG) for ₹9,300.50 instead of ₹12,299.',
      'Get a 24.38% discount and earn 246 Q Coins with your purchase.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'A good choice for athletes who want to build lean muscle and recover well.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: '24.99% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Coupon Code – Save 24.99% on Prime Whey Triple Blend Isolate Protein',
    description: 'Get 24.99% off on Prime Whey Triple Blend Isolate Protein Kesar Kaju Pista 4 KG.',
    points: [
      'Buy the 4 KG pack for ₹13,801.09 instead of ₹18,399.',
      'Save 24.99% on this premium triple blend protein.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'Good for regular gym training and long-term protein needs.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: '18.07% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Discount Code – Save 18.07% on Prime Whey Coffee',
    description: 'Buy Prime Whey Triple Blend Isolate Protein Coffee 2 KG at a lower price.',
    points: [
      'Pay only ₹7,700.60 instead of ₹9,399 and save 18.07%.',
      'Enjoy a protein blend with rich coffee flavour for daily nutrition.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'Perfect for recovery after workouts and muscle support.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '22.33% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Discount Code – Save 22.33% on Hazelnut Coffee Whey',
    description: 'Get 22.33% off on Prime Whey Triple Blend Isolate Protein Hazelnut Coffee.',
    points: [
      'Buy the 2 KG pack for ₹7,300.20 instead of ₹9,399.',
      'Earn 188 Q Coins on eligible purchases.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'A tasty protein option for your daily fitness goals.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: '29.08% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Promo Code – Save 29.08% on Nitrapure Whey Protein',
    description: 'Get 29.08% off on Nitrapure Whey Protein Choco-Badam 1 KG.',
    points: [
      'Buy Nitrapure Whey Protein for ₹3,899.89 instead of ₹5,499.',
      'Earn 102 Q Coins with your order.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'Good for building strength and helping muscle recovery.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '20.59% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Promo Code – Save 20.59% on Prime Whey + Pump Combo',
    description: 'Get 20.59% off on the Prime Whey + Pump Kesar Kaju Pista + Orange Combo.',
    points: [
      'Buy the 2 KG + 450 ML combo for ₹7,899.71 instead of ₹9,948.',
      'Earn 199 Q Coins on eligible purchases.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'A full combo for energy before your workout and nutrition after it.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: '24.99% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'QNT Sport Offers – Save 24.99% on Prime Whey Coffee 4 KG',
    description: 'Buy Prime Whey Triple Blend Isolate Protein Coffee 4 KG at a lower price.',
    points: [
      'Pay ₹13,801.09 instead of ₹18,399 and save 24.99%.',
      'Earn 368 Q Coins with your purchase.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'Very good value for athletes who take protein supplements regularly.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: '19.77% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Coupon Code – Save 19.77% on Irish Chocolate Whey Protein',
    description: 'Get 19.77% off on Prime Whey Triple Blend Isolate Protein Irish Chocolate 1 KG.',
    points: [
      'Buy the 1 KG pack for ₹3,850.24 instead of ₹4,799.',
      'Get a 19.77% discount and earn 96 Q Coins.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'A good option for daily protein intake and muscle recovery.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: '24.96% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Coupon Code – Save 24.96% on Prime Whey Kesar Kaju Pista',
    description: 'Get Prime Whey Kesar Kaju Pista 500 G at a special lower price.',
    points: [
      'Save 24.96% and pay only ₹1,875.25 instead of ₹2,499.',
      'Earn 50 Q Coins with your purchase.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'Perfect for anyone who wants a small pack of whey protein.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: '6.8% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Discount Code – Save 6.8% on Prime Whey Coffee 500 G',
    description: 'Buy Prime Whey Coffee 500 G at a reduced price for a limited time.',
    points: [
      'Get the 500 G pack for ₹2,049.47 instead of ₹2,199.',
      'Earn 44 Q Coins on eligible purchases.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'An easy choice for daily fitness and nutrition.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: '24.38% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Discount Code – Save 24.38% on ISO Ripped Whey Kesar Malai Kulfi',
    description: 'Get 24.38% off on ISO Ripped Whey Isolate Protein Kesar Malai Kulfi 2 KG.',
    points: [
      'Buy the 2 KG pack for ₹9,300.50 instead of ₹12,299.',
      'Earn 246 Q Coins with your order.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'Great for lean muscle support, with a special Kesar Malai Kulfi flavour.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-12',
    badge: '16.56% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Promo Code – Save 16.56% on Prime Whey + Pump Irish Chocolate Combo',
    description: 'Get 16.56% off on the Prime Whey + Pump Irish Chocolate + Peach combo.',
    points: [
      'Buy the 2 KG + 450 ML combo for ₹8,300.61 instead of ₹9,948.',
      'Earn 199 Q Coins on eligible purchases.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'Made to support your workout performance and recovery.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-13',
    badge: '20.59% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'CODE',
    title: 'QNT Sport Promo Code – Save 20.59% on Prime Whey + Pump Hazelnut Coffee Combo',
    description: 'Get 20.59% off on the Prime Whey + Pump Hazelnut Coffee + Peach combo.',
    points: [
      'Buy the 2 KG + 450 ML combo for ₹7,899.71 instead of ₹9,948.',
      'Earn 199 Q Coins with your purchase.',
      'Use Crew7 coupon code to get an extra 7% discount on every product.',
      'A complete nutrition combo for strength, recovery and daily training.'
    ],
    code: 'Crew7',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
