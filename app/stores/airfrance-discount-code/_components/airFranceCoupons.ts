export interface Coupon {
  id: string;
  badge: string;
  badgeType?: string;
  title: string;
  description: string;
  code: string;
  type: string;
  verified: string;
  userType?: string;
  validTill?: string;
  points?: string[];
}

export const AIR_FRANCE_COUPONS: Coupon[] = [
  {
    id: 'af1',
    badge: '$50 OFF',
    badgeType: 'FLAT',
    title: 'Air France Promo Code – Save $50 on Bookings Over $500',
    description: 'Get $50 OFF when your eligible Air France booking is $500 or more.',
    code: '',
    type: 'DEAL',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
    points: [
      'Save $50 on eligible flight bookings worth $500 or more.',
      'The discount applies to eligible sitewide purchases.',
      'Book international and domestic flights at lower prices.',
      'A limited-time offer on eligible bookings.',
    ],
  },
  {
    id: 'af2',
    badge: '20% OFF',
    badgeType: 'UP TO',
    title: 'Air France Promo Code – Save 20% on Flight Bookings',
    description: 'Get up to 20% OFF on eligible Air France flight bookings.',
    code: '',
    type: 'DEAL',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
    points: [
      'Get 20% OFF on selected Air France bookings.',
      'Save on flights to popular international destinations.',
      'The discount applies only on eligible fares.',
      'The offer is available only for a limited time.',
    ],
  },
  {
    id: 'af3',
    badge: '£20 OFF',
    badgeType: 'FLAT',
    title: 'Air France Discount Code – Save £20 on Eligible Flights',
    description: 'Book your next trip and save £20 on eligible Air France bookings.',
    code: '',
    type: 'DEAL',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
    points: [
      'Get £20 OFF on eligible flight bookings.',
      'Applicable on selected Air France travel plans.',
      'Good for international and regional travel.',
      'Limited-time savings on eligible purchases.',
    ],
  },
  {
    id: 'af4',
    badge: '10% OFF',
    badgeType: 'FLAT',
    title: 'Air France Discount Code – Get 10% OFF Selected Bookings',
    description: 'Get extra savings when you book eligible Air France flights.',
    code: '',
    type: 'DEAL',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
    points: [
      'Save 10% on selected Air France flight bookings.',
      'The discount is available on eligible fares.',
      'Book early to save more on your travel.',
      'The offer is valid only for a limited period.',
    ],
  },
  {
    id: 'af5',
    badge: '25% OFF',
    badgeType: 'UP TO',
    title: 'Air France Coupon Code – Save Up to 25% on Flight Tickets',
    description: 'Book your next holiday and get bigger savings on airfare.',
    code: '',
    type: 'DEAL',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
    points: [
      'Get up to 25% OFF on selected Air France flight tickets.',
      'The discount applies on eligible routes and fare types.',
      'Travel to international destinations for less.',
      'A limited-time airfare offer.',
    ],
  },
  {
    id: 'af6',
    badge: '10% OFF',
    badgeType: 'FLAT',
    title: 'Air France Coupon Code – Get 10% OFF Flight Tickets',
    description: 'Save more on your next Air France booking with this flight deal.',
    code: '',
    type: 'DEAL',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
    points: [
      'Get 10% OFF on eligible Air France tickets.',
      'Available on selected flight bookings.',
      'Perfect for business and leisure travel.',
      'The offer is valid for a limited time.',
    ],
  },
  {
    id: 'af7',
    badge: '$55 OFF',
    badgeType: 'FLAT',
    title: 'Air France Voucher Code – Save $55 on Flight Bookings',
    description: 'Bring down your travel cost with savings on eligible Air France bookings.',
    code: '',
    type: 'DEAL',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026',
    points: [
      'Get $55 OFF on eligible flight bookings.',
      'Available on selected Air France travel purchases.',
      'Save on international and long-haul flights.',
      'The offer is valid only on eligible bookings.',
    ],
  },
];
