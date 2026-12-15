export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const LENOVO_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: 'UP TO ₹20,000 CASHBACK',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Coupon Code: Up to ₹20,000 Cashback',
    description: 'Shop Lenovo laptops with the YEARENDSALE coupon code and pick up extra perks at checkout.',
    points: [
      'Enter coupon code YEARENDSALE to access Lenovo\'s current deals.',
      'Earn up to ₹20,000 cashback on credit cards, with No Cost EMI available for up to 12 months.',
      'Add a 3-Year Warranty Pack for as little as ₹999.',
      'Qualify for an exchange bonus of up to ₹15,000 and a student discount of up to 10% on eligible orders.'
    ],
    code: 'YEARENDSALE',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: '47% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Coupon Code: Save 47% on ThinkPad E16',
    description: 'The ThinkPad E16 with an Intel Core Ultra 5 processor is now nearly half off.',
    points: [
      'Pay ₹1,19,991 instead of ₹2,29,991.',
      'Work on a machine with Intel Core Ultra 5, 16GB RAM, and a 512GB SSD.',
      'Collect 5,084 My Lenovo Rewards with your order.',
      'Apply YEARENDSALE to see if your purchase qualifies for added savings.'
    ],
    code: 'YEARENDSALE',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: '49% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Discount Code: Save 49% on ThinkBook 14x Ultra 7',
    description: 'The ThinkBook 14x Copilot+ PC is priced far below its original tag.',
    points: [
      'Buy it for ₹1,27,491 rather than ₹2,49,991, a 49% savings.',
      'Get Intel Core Ultra 7, 16GB RAM, and a 512GB SSD.',
      'Comes with Windows 11 Home and Copilot+ AI features.',
      'Earn 5,402 My Lenovo Rewards.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '46% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Discount Code: Save 46% on ThinkPad E14 Intel Core 7',
    description: 'Boost your daily productivity with a ThinkPad E14 at a lower price.',
    points: [
      'Get the laptop for ₹1,49,991, down from ₹2,79,991.',
      'Choose a configuration with an Intel Core 7 processor, 32GB RAM, and a 512GB SSD.',
      'Pick up 6,356 My Lenovo Rewards.',
      'Use YEARENDSALE on eligible purchases.'
    ],
    code: 'YEARENDSALE',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: '34% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Promo Code: Save 34% on LOQ Gaming Laptop',
    description: 'Game for less with a price cut on the Lenovo LOQ.',
    points: [
      'Pay ₹1,51,991 instead of ₹2,30,991.',
      'Play on an Intel Core i5, an RTX 3050 6GB GPU, and 16GB RAM.',
      'Storage is a 512GB SSD, and Windows 11 is included.',
      'Receive 6,440 My Lenovo Rewards.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '42% OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Promo Code: Save 42% on ThinkBook 14x Ultra 5',
    description: 'Lenovo is offering a sizable discount on the ThinkBook 14x.',
    points: [
      'Take it home for ₹1,14,991, reduced from ₹1,99,991.',
      'Rely on Intel Core Ultra 5, 16GB RAM, and a 512GB SSD.',
      'Enjoy Intel Arc Graphics and Windows 11 Home.',
      'Add 4,873 My Lenovo Rewards to your account.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: '54% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Voucher Code: Save 54% on ThinkPad E14 Ryzen 7',
    description: 'The ThinkPad E14 with an AMD Ryzen 7 processor carries a major markdown.',
    points: [
      'Save 54% on this AMD Ryzen 7 laptop.',
      'Get 16GB RAM and a 512GB SSD to go with the processor.',
      'Windows 11 Home is included for everyday work.',
      'Enter YEARENDSALE before you check out.'
    ],
    code: 'YEARENDSALE',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: '50% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Lenovo Voucher Code: Save 50% on Yoga Slim 9',
    description: 'The Lenovo Yoga Slim 9 is available at half off its original price.',
    points: [
      'Pay ₹1,59,990 after the 50% discount.',
      'Choose Intel Core Ultra 7, 16GB RAM, and a 1TB SSD.',
      'Expect premium performance, easy portability, and AI-assisted productivity.',
      'Apply YEARENDSALE to take advantage of Lenovo\'s latest offers.'
    ],
    code: 'YEARENDSALE',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
