export interface Coupon {
  id: string; badge: string; badgeType: string; badgeColor: string; color: string;
  type: string; title: string; description: string; points: string[];
  code: string; verified: string; userType: string; validTill: string;
}

export const HUAWEI_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: 'RM 1,100 OFF',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Coupon Code: Save RM 1,100 on Huawei Pura 70 Pro',
    description: 'Take RM 1,100 off the Huawei Pura 70 Pro for a short time.',
    points: [
      'Cut RM 1,100 from the price of the Pura 70 Pro.',
      'Get flagship performance and advanced camera technology.',
      'The discount applies to eligible purchases during the promotion.',
      'Order before the offer ends.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: 'BEST PRICE',
    badgeType: 'COUPON CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Coupon Code: MateBook X Pro at Its Best Price',
    description: 'The Huawei MateBook X Pro is available at a special reduced price.',
    points: [
      'Get the Intel Core Ultra 7 model at the lowest price offered.',
      'Rely on premium performance for work and creative projects.',
      'The laptop deal lasts for a limited time.',
      'Buy while supplies last.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: 'FROM RM 899',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Discount Code: FreeClip Starting at RM 899',
    description: 'Wear Huawei FreeClip earbuds at an exclusive price.',
    points: [
      'Pay RM 899 for the FreeClip.',
      'Listen comfortably with an open-ear design and quality sound.',
      'Use them for music, workouts, and phone calls.',
      "The promotional price won't last long."
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: 'FROM RM 599',
    badgeType: 'DISCOUNT CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Discount Code: Smartwatches Starting at RM 599',
    description: 'Huawei smartwatches start at RM 599 during this sale.',
    points: [
      'Browse Huawei watches and smartwatches from RM 599.',
      'Pick among fitness and lifestyle models.',
      'Track your health and activity at a good value.',
      'Shop within the limited offer period.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: 'BEST PRICE',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Promo Code: Nova 12s at Its Best Price',
    description: 'Treat yourself to the Huawei Nova 12s at a promotional price.',
    points: [
      'Buy the Nova 12s at a special reduced rate.',
      'Enjoy premium features and a stylish design.',
      'The phone deal is available for a limited time.',
      'Stock is limited, so order soon.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '£50 OFF',
    badgeType: 'PROMO CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Promo Code: Save £50 on FreeClip 2 Color Play',
    description: 'Get an instant £50 discount on the latest Huawei FreeClip 2.',
    points: [
      'Take £50 off the FreeClip 2 Color Play.',
      'The promotion is available for a short period.',
      'Pick up premium wireless earbuds for less.',
      'Valid on eligible purchases.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: 'EXTRA 10% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Voucher Code: Extra 10% Off FreeBuds Neo',
    description: 'Take another 10% off Huawei FreeBuds Neo.',
    points: [
      'Receive an extra 10% discount on the earbuds.',
      'Enjoy quality wireless audio at a lower cost.',
      'The promotion is time-limited.',
      'Applies to eligible orders.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: 'EXTRA 10% OFF',
    badgeType: 'VOUCHER CODE',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'COUPON',
    title: 'Huawei Voucher Code: Extra 10% Off GT Runner 2',
    description: 'Save more on the Huawei GT Runner 2 smartwatch.',
    points: [
      'Get an additional 10% off the GT Runner 2.',
      'Use advanced fitness and health tracking features.',
      'The smartwatch offer is available for a limited time.',
      'Works on qualifying purchases.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: '£20 OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'DEAL',
    title: 'Huawei Deals: Save £20 on WATCH D3 Health Package',
    description: 'Get an instant discount on the Huawei WATCH D3 bundle.',
    points: [
      'Take £20 off the WATCH D3 Health Package.',
      'Monitor your health with smart tracking features.',
      'A good option for people focused on fitness and wellness.',
      'The offer is valid for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: 'EXTRA 10% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'DEAL',
    title: 'Huawei Offers: Extra 10% Off Huawei WATCH 6',
    description: 'Pick up the Huawei WATCH 6 with an additional discount.',
    points: [
      'Receive an extra 10% off this watch.',
      'Use advanced smart features and long battery life.',
      'The promotion runs for a limited period.',
      'Available on eligible purchases.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: 'EXTRA 10% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'DEAL',
    title: 'Huawei Deals: Extra 10% Off Selected Products',
    description: 'Lower your total across a range of selected Huawei products.',
    points: [
      'Take an extra 10% off eligible items.',
      'Shop smartphones, wearables, laptops, and accessories.',
      'The discount covers selected products only.',
      'A limited-time promotion across the store.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-12',
    badge: 'EXTRA 10% OFF',
    badgeType: 'OFFER',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'DEAL',
    title: 'Huawei Offers: Extra 10% Off Watch Ultimate 2',
    description: "Get additional savings on Huawei's premium Watch Ultimate 2.",
    points: [
      'Save an extra 10% on the Watch Ultimate 2.',
      'Follow your health and fitness with flagship tracking features.',
      'The smartwatch promotion is available for a limited time.',
      'Good while the offer is live.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-13',
    badge: 'EXTRA 10% OFF',
    badgeType: 'DEAL',
    badgeColor: 'bg-[#CF0A2C]',
    color: '#CF0A2C',
    type: 'DEAL',
    title: 'Huawei Deals: Extra 10% Off Huawei FreeArc',
    description: 'Pick up Huawei FreeArc wireless earbuds for less today.',
    points: [
      'Take an extra 10% off the FreeArc.',
      'Listen comfortably with an open-ear design and premium sound.',
      'Suited to workouts and daily use.',
      'The promotion is open for a limited time.'
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  }
];
