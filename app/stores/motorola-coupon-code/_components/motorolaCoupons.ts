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

export const MOTOROLA_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹3,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Motorola Coupon Code – Up to ₹3,000 Instant Bank Discount on Edge & Razr Series',
    description: 'Save up to ₹3,000 on Motorola Edge 50 Pro, Edge 50 Neo, and Razr 50 Ultra smartphones.',
    points: [
      'Valid on Axis, HDFC, and ICICI Bank credit cards.',
      'Applicable on Motorola.in and Flipkart.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO 25% OFF',
    badgeType: 'SALE',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Up to 25% OFF on Moto G Series 5G Smartphones & Moto Buds',
    description: 'Grab verified deals on Moto G85 5G, Moto G64 5G, and Moto Buds+ audio gear.',
    points: [
      'Includes 1-year official Motorola India warranty.',
      'No Cost EMI available on select bank cards.',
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
    title: 'Flat ₹500 OFF on Motorola TurboPower Chargers & Cases',
    description: 'Apply this Motorola promo code to save ₹500 on official 68W/125W TurboPower chargers.',
    points: [
      'Minimum order value ₹1,499.',
      'Valid for all users on Motorola.in.',
    ],
    code: 'MOTO500',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
