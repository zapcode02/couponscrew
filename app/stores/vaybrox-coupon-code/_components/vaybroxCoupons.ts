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

export const VAYBROX_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '10% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'SITEWIDE',
    title: 'Vaybrox Coupon Code – Save 10% on Refurbished Phones & Electronics',
    description: 'Use coupon code VAYBROX199 at checkout to get a flat 10% off on your Vaybrox order.',
    points: [
      'Save 10% on refurbished phones and electronics.',
      'Valid for all users on eligible products.',
      'Apply the code at checkout before payment.',
      'Great way to save on quality refurbished devices.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: 'FROM ₹6,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Promo Code – Refurbished iPhone 8 from ₹6,999',
    description: 'Upgrade to a refurbished iPhone 8 at a low starting price.',
    points: [
      'Buy the Apple iPhone 8 (Refurbished) starting from ₹6,999.',
      'Pick from many storage and condition options.',
      'Get Apple performance at a budget-friendly price.',
      'A good choice for daily use and first-time iPhone buyers.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: 'FROM ₹5,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Promo Code – Refurbished iPhone 8 Plus from ₹5,999',
    description: 'Get the iPhone 8 Plus at a special refurbished price.',
    points: [
      'Buy the Apple iPhone 8 Plus (Refurbished) starting at ₹5,999.',
      'Choose the configuration that suits your needs.',
      'Save on a premium Apple smartphone with refurbished pricing.',
      'Perfect for users who like a bigger screen.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: 'FROM ₹8,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Discount Code – Refurbished iPhone X from ₹8,999',
    description: 'Get the iPhone X for less with refurbished pricing.',
    points: [
      'Buy the Apple iPhone X (Refurbished) from ₹8,999.',
      'Available in many storage and condition options.',
      "Enjoy Apple's edge-to-edge display at a lower cost.",
      'Good for users who want premium features on a budget.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: 'FROM ₹4,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Discount Code – Refurbished iPhone SE from ₹4,999',
    description: 'Get a small-size iPhone at one of the lowest refurbished prices.',
    points: [
      'Buy the Apple iPhone SE 1st Gen (Refurbished) starting from ₹4,999.',
      'Pick from the available storage variants.',
      'Enjoy Apple performance in a compact design.',
      'Great for daily calls, messages and apps.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: 'FROM ₹5,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Voucher Code – Refurbished iPhone 7 from ₹5,999',
    description: 'Save on a refurbished iPhone 7 with many options to choose from.',
    points: [
      'Get the Apple iPhone 7 (Refurbished) from ₹5,999.',
      'Choose the storage option that fits your budget.',
      'Enjoy reliable performance for daily tasks.',
      'A smart choice for buyers who watch their budget.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: 'FROM ₹5,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Voucher Code – Refurbished iPhone 7 Plus from ₹5,999',
    description: 'Get an iPhone with a bigger screen without spending too much.',
    points: [
      'Buy the Apple iPhone 7 Plus (Refurbished) starting at ₹5,999.',
      'Available in many storage variants.',
      'Enjoy a large display for entertainment and work.',
      'Shop now while stock lasts.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: 'FROM ₹14,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Coupon Code – Refurbished iPhone 11 Pro from ₹14,999',
    description: 'Enjoy premium Apple performance at a lower price.',
    points: [
      'Get the Apple iPhone 11 Pro (Refurbished) from ₹14,999.',
      'Choose the storage option that meets your needs.',
      'Save money compared to buying a new phone.',
      'Good for users who want flagship features.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: 'FROM ₹16,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Coupon Code – Refurbished iPhone 11 Pro Max from ₹16,999',
    description: 'Get a premium iPhone with refurbished savings.',
    points: [
      'Buy the Apple iPhone 11 Pro Max (Refurbished) starting at ₹16,999.',
      'Pick from many storage configurations.',
      'Enjoy a big display and a premium Apple experience.',
      'Great value for users who want to upgrade their phone.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: 'FROM ₹8,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Referral Code – Refurbished iPhone XR from ₹8,999',
    description: 'Upgrade to the iPhone XR at a low refurbished price.',
    points: [
      'Buy the Apple iPhone XR (Refurbished) from ₹8,999.',
      'Available in different storage options.',
      'Get Apple quality at a lower cost.',
      'Suitable for daily use and entertainment.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: 'FROM ₹13,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Referral Code – Refurbished iPhone 12 from ₹13,999',
    description: 'Save on the iPhone 12 with refurbished pricing.',
    points: [
      'Buy the Apple iPhone 12 (Refurbished) starting from ₹13,999.',
      'Choose the configuration that fits your needs.',
      'Enjoy modern Apple performance at a lower price.',
      'A solid upgrade for daily smartphone users.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-12',
    badge: 'FROM ₹13,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Deals – Refurbished iPhone 11 from ₹13,999',
    description: 'Find great value on a refurbished iPhone 11.',
    points: [
      'Get the Apple iPhone 11 (Refurbished) from ₹13,999.',
      'See many storage options.',
      'Save on a popular Apple smartphone.',
      'Shop while the current price is available.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-13',
    badge: 'FROM ₹23,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Deals – Refurbished iPhone 14 from ₹23,999',
    description: 'Buy a refurbished iPhone 14 at a lower price.',
    points: [
      'Buy the Apple iPhone 14 (Refurbished) starting at ₹23,999.',
      'Pick from the available storage variants.',
      'Enjoy flagship Apple features for less.',
      'Perfect for customers who want a newer iPhone.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-14',
    badge: 'FROM ₹22,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Cart Code – Refurbished iPhone 12 Pro Max from ₹22,999',
    description: 'Upgrade to a premium Apple phone with refurbished savings.',
    points: [
      'Buy the Apple iPhone 12 Pro Max (Refurbished) from ₹22,999.',
      'Choose the storage option that suits your needs.',
      'Save money compared to buying a new model.',
      'A great option for photography and entertainment.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-15',
    badge: 'FROM ₹17,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Cart Code – Refurbished iPhone 13 Mini from ₹17,999',
    description: 'Get a small-size flagship iPhone at a lower price.',
    points: [
      'Buy the Apple iPhone 13 mini (Refurbished) starting from ₹17,999.',
      'Pick from the available storage configurations.',
      'Enjoy premium Apple performance in a compact design.',
      'Good for users who like smaller phones.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-16',
    badge: 'FROM ₹10,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Offers – Refurbished iPhone XS from ₹10,999',
    description: 'Find low prices on the refurbished iPhone XS.',
    points: [
      'Buy the Apple iPhone XS (Refurbished) from ₹10,999.',
      'Choose the storage option that matches your needs.',
      'Enjoy premium Apple features at a lower price.',
      'Great value for daily smartphone users.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-17',
    badge: 'FROM ₹12,999',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Vaybrox Offers – Refurbished iPhone XS Max from ₹12,999',
    description: 'Save on a big-screen refurbished iPhone with flexible options.',
    points: [
      'Buy the Apple iPhone XS Max (Refurbished) starting at ₹12,999.',
      'Available in many storage variants.',
      'Enjoy a bigger display and a premium Apple design.',
      'Shop now while the current refurbished price is available.'
    ],
    code: 'VAYBROX199',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
