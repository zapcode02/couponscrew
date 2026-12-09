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

export const REALME_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹4,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Realme Coupon Code – Up to ₹4,000 Instant Bank Discount on Realme GT & Number Series',
    description: 'Save up to ₹4,000 on Realme GT 6, Realme 13 Pro+, and Narzo series smartphones with eligible bank cards.',
    points: [
      'Valid on ICICI, HDFC, and SBI credit card full-swipe & EMI orders.',
      'Applicable on Realme.com, Amazon, and Flipkart.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO 35% OFF',
    badgeType: 'AUDIO',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Up to 35% OFF on Realme Buds Air, Watch & Power Banks',
    description: 'Grab verified deals on Realme Buds Air 6, Buds Wireless, and fast-charging power banks.',
    points: [
      'Includes 1-year official Realme India warranty.',
      'Free delivery on orders above ₹499.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-3',
    badge: '₹500 OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#22C55E]',
    color: '#22C55E',
    type: 'COUPON CODE',
    title: 'Flat ₹500 OFF on Realme Store App First Order',
    description: 'New Realme Store app users get flat ₹500 off on select smartphones and accessories.',
    points: [
      'Minimum order value ₹7,999.',
      'Valid once per new Realme account.',
    ],
    code: 'REALME500',
    verified: 'Verified',
    userType: 'New Users',
    validTill: '31 Dec 2026',
  },
];
