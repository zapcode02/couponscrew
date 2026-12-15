export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const INFINIX_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '36% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Coupon Code: Save 36% on GT 50 Pro',
    description: 'The Infinix GT 50 Pro flagship gaming phone is marked down for a limited time.',
    points: [
      'Pay ₹69,999 instead of ₹1,10,998.',
      'Take a flat 36% off this high-end gaming smartphone.',
      'Get strong performance for gaming and juggling multiple apps.',
      'Redeem Reward Points for vouchers and gift cards on eligible purchases.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: '24% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Coupon Code: Save 24% on HOT 70 Pro',
    description: 'Move up to the Infinix HOT 70 Pro at a reduced price.',
    points: [
      'Buy it for ₹24,999, down from ₹32,999.',
      'Keep 24% of the original price in your pocket.',
      'Count on smooth performance for daily use and entertainment.',
      'Order while this smartphone deal lasts.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: '28% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Discount Code: Save 28% on NOTE EDGE',
    description: 'The Infinix NOTE EDGE brings premium features at a lower price.',
    points: [
      'Get it for ₹24,999 instead of ₹34,999.',
      'Save 28% on eligible purchases.',
      'A solid pick for gaming, photos, and streaming.',
      'Available only while stock remains.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '28% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Discount Code: Save 28% on NOTE 60 Pro',
    description: 'Take home the Infinix NOTE 60 Pro for less today.',
    points: [
      'Pay ₹35,999 rather than ₹49,999.',
      'Enjoy a 28% reduction on this premium phone.',
      'Designed for strong performance and daily productivity.',
      'The deal covers eligible orders for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: 'UP TO 15% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Promo Code: Up to 15% Off With Coupon 2026',
    description: 'Use the latest Infinix coupon to trim your total even further.',
    points: [
      'Enter coupon code 2026 to receive up to 15% off.',
      'Applies to selected Infinix smartphones and accessories.',
      'Type the code in at checkout on eligible orders.',
      'The offer stays open for a limited period.'
    ],
    code: '2026',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '7% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Promo Code: 7% Student Discount',
    description: 'Students can save on Infinix products with an exclusive code.',
    points: [
      'Enter coupon code NGS for 7% off.',
      'Valid on eligible Infinix purchases.',
      'Verify your student status wherever required.',
      'This student offer is available for a limited time.'
    ],
    code: 'NGS',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: 'UP TO 12% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Voucher Code: Up to 12% Off Storewide',
    description: 'Reduce the price of your next Infinix order with a storewide voucher.',
    points: [
      'Apply coupon code CTOC for up to 12% off.',
      'Works on selected Infinix products.',
      'Add the code at checkout to see the discount.',
      'The offer remains valid for a limited period.'
    ],
    code: 'CTOC',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: 'UP TO 10% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Infinix Voucher Code: Up to 10% Off GT 30 Pro',
    description: 'Add extra savings to your purchase of the Infinix GT 30 Pro.',
    points: [
      'Use coupon code T to get up to 10% off.',
      'Valid on eligible GT 30 Pro orders.',
      'Put the code in at checkout to claim the discount.',
      'A limited-time promotional price cut.'
    ],
    code: 'T',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: 'UP TO 20% CASHBACK',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Infinix Deals: Up to 20% Cashback on Smart 5',
    description: 'Earn cashback when you buy the Infinix Smart 5.',
    points: [
      'Receive up to 20% cashback on eligible Smart 5 orders.',
      'Stretch your budget with this ongoing promotion.',
      'Cashback applies to qualifying transactions only.',
      'Offer available for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: '10% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Infinix Offers: Save 10% at iShopping',
    description: 'Buy Infinix phones online through iShopping and pay less.',
    points: [
      'Take up to 10% off selected Infinix smartphones.',
      'Claim it without entering a coupon code.',
      'Browse eligible models at lower prices.',
      'Shop while the offer is active.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
