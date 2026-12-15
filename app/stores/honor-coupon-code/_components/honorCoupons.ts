export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const HONOR_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: '₹2,000 OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Honor Coupon Code: Flat ₹2,000 Off Honor 9X',
    description: 'Take ₹2,000 off the Honor 9X smartphone for a limited time.',
    points: [
      'Receive a flat ₹2,000 discount on the Honor 9X.',
      'Add an eligible exchange offer to save even more.',
      'The smartphone deal is available only for a short period.',
      "You don't need a coupon code to get the offer."
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: 'UP TO 60% OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Honor Coupon Code: Up to 60% Off Smart Bands',
    description: 'Browse Honor Smart Bands with markdowns of up to 60%.',
    points: [
      'Save as much as 60% on selected bands.',
      'Look at fitness bands with health and activity tracking.',
      'Discounts apply to eligible models for a limited time.',
      'The deal works without a coupon code.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: 'UP TO 50% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Honor Discount Code: Up to 50% Off Honor Watch Magic',
    description: 'Get selected Honor Watch Magic smartwatches at up to half off.',
    points: [
      'Take up to 50% off Watch Magic models.',
      'Buy premium smartwatches at lower prices.',
      'The offer covers selected variants only.',
      "There's no need to enter a coupon code."
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '15% OFF',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Honor Discount Code: Flat 15% Off 10,000mAh Power Bank',
    description: 'Pick up the Honor 10,000mAh Power Bank for 15% less.',
    points: [
      'Get a 15% discount on this power bank.',
      'Keep your devices charged while you travel.',
      'The discount lasts for a limited period.',
      'No coupon code is necessary.'
    ],
    code: '',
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
    title: 'Honor Promo Code: Flat 34% Off AD20 Wireless Mouse',
    description: 'The Honor AD20 Wireless Optical Mouse is discounted by 34%.',
    points: [
      'Take 34% off the AD20 Wireless Mouse.',
      'Connect without cables using Bluetooth.',
      'Use it with laptops, desktops, and tablets.',
      'Skip the coupon code, since none is required.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '₹6,499',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Honor Promo Code: Honor 9s for Just ₹6,499',
    description: 'Get the Honor 9s smartphone for only ₹6,499.',
    points: [
      'Buy the 9s at its special price of ₹6,499.',
      'Get 2GB of RAM and 32GB of internal storage.',
      'Add up to 512GB more with expandable storage.',
      'The price holds for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: '₹9,999',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Honor Voucher Code: Honor 9A for Just ₹9,999',
    description: 'Take home the Honor 9A smartphone for ₹9,999.',
    points: [
      'Pay the discounted price of ₹9,999.',
      'The phone comes with 3GB of RAM and 64GB of storage.',
      'Expand storage by up to 512GB.',
      'No coupon code is needed to get this deal.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: '₹17,999',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'COUPON',
    title: 'Honor Voucher Code: Honor 9X Pro for ₹17,999',
    description: "Shop the Honor 9X Pro at a special price of ₹17,999.",
    points: [
      'Get the 9X Pro for ₹17,999.',
      "Save on one of Honor's more premium smartphones.",
      'This promotional pricing is available for a short time.',
      "You don't have to use a coupon code."
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: 'UP TO ₹9,999 OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Honor Deals: Save Up to ₹9,999 on Selected Smartphones',
    description: 'Cut as much as ₹9,999 off eligible Honor smartphones.',
    points: [
      'Save up to ₹9,999 on chosen phone models.',
      'Deals apply to featured smartphones.',
      'The promotional prices are available for a limited period.',
      'No coupon code is required.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: '₹2,499',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Honor Offers: Honor Band 3 for ₹2,499',
    description: 'The Honor Band 3 is on offer at ₹2,499.',
    points: [
      'Buy the Band 3 fitness tracker for ₹2,499.',
      'Follow your daily fitness and activity goals.',
      'The price is available on eligible purchases for a limited time.',
      "A coupon code isn't needed."
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: 'SPECIAL PRICE',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#5B4FBE]',
    color: '#5B4FBE',
    type: 'DEAL',
    title: 'Honor Deals: Honor Scale at a Special Price',
    description: 'Check out the Honor Smart Scale at a reduced price.',
    points: [
      'Pick up the Honor Scale at its promotional price.',
      'Monitor your weight and body composition with ease.',
      'A handy tool for everyday health tracking.',
      'No coupon code is required.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
