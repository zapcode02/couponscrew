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

export const IPHONE_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹10,000 OFF',
    badgeType: 'BANK OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'iPhone Coupon Code – Up to ₹10,000 Instant Bank Discount on iPhone 16 & 17 Series',
    description: 'Get up to ₹10,000 instant savings on iPhone 16, iPhone 16 Pro, and iPhone 17 models with eligible credit cards.',
    points: [
      'Valid on ICICI Bank, SBI, and HDFC Bank credit card full-swipe and EMI transactions.',
      'Applicable on select iPhone models purchased via Apple Store Online & authorised partners.',
      'No separate promo code required — discount applies automatically at checkout.',
      'Can be combined with eligible smartphone trade-in exchange bonuses.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-2',
    badge: 'UP TO ₹65,000',
    badgeType: 'EXCHANGE',
    badgeColor: 'bg-[#FF5722]',
    color: '#FF5722',
    type: 'DEAL',
    title: 'Apple Trade In – Up to ₹65,000 Exchange Value on Your Old Smartphone',
    description: 'Trade in your eligible iPhone or Android smartphone for instant credit toward a brand-new iPhone.',
    points: [
      'Instant credit applied directly to your new iPhone order.',
      'Free doorstep pickup and inspection across major Indian cities.',
      'Higher trade-in values for iPhone 13, 14, and 15 series in good condition.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-3',
    badge: 'NO COST EMI',
    badgeType: 'FINANCE',
    badgeColor: 'bg-[#22C55E]',
    color: '#22C55E',
    type: 'DEAL',
    title: 'No Cost EMI for Up to 24 Months on Latest iPhone Models',
    description: 'Split your iPhone purchase into easy monthly instalments with zero interest charges on leading bank cards.',
    points: [
      'Available for 3, 6, 9, 12, and 24-month tenures on select cards.',
      'Zero down payment options available on eligible EMI plans.',
      'Applicable across all storage variants and colours.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
  {
    id: 'coupon-4',
    badge: '15% OFF',
    badgeType: 'ACCESSORIES',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON CODE',
    title: 'Up to 15% OFF on MagSafe Cases, Chargers & AirPods Bundles',
    description: 'Save on official Apple MagSafe cases, 20W USB-C adapters, and AirPods when bundled with your iPhone.',
    points: [
      'Valid on official Apple accessories and MFI-certified gear.',
      'Includes free standard delivery across India.',
    ],
    code: 'APPLE15',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
  },
];
