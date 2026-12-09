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

export const XIAOMI_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹5,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Xiaomi Coupon Code – Up to ₹5,000 Instant Bank Discount on Xiaomi 14 & 15 Series',
    description: 'Enjoy instant bank discounts of up to ₹5,000 on flagship Xiaomi smartphones and tablets at Mi.com.',
    points: [
      'Valid on ICICI, HDFC, and SBI credit cards & EMI transactions.',
      'Applicable on Xiaomi 14, Xiaomi 14 CIVI, and Xiaomi Pad series.',
      'Automatically applied at payment checkout.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO 40% OFF',
    badgeType: 'SALE',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Xiaomi Smart TVs, Soundbars & Home Appliances – Up to 40% OFF',
    description: 'Save big on Xiaomi Smart TVs, air purifiers, robot vacuums, and smart home accessories.',
    points: [
      'Covers QLED TVs, 4K Android TVs, and Mi Smart Air Purifiers.',
      'Includes free installation on select large-screen TVs.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-3',
    badge: '₹1,000 OFF',
    badgeType: 'APP OFFER',
    badgeColor: 'bg-[#22C55E]',
    color: '#22C55E',
    type: 'COUPON CODE',
    title: 'Flat ₹1,000 OFF on First Order via Mi Store App',
    description: 'New Mi Store app users get flat ₹1,000 off on select smartphones and audio accessories.',
    points: [
      'Minimum order value ₹10,000.',
      'Valid once per new Mi account on the mobile app.',
    ],
    code: 'XIAOMI1000',
    verified: 'Verified',
    userType: 'New Users',
    validTill: '31 Dec 2026',
  },
];
