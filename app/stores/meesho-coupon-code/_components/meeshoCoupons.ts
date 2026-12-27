// Coupon type
export interface Coupon {
  id: string;
  badge: string;
  badgeType: 'UP TO' | 'FLAT' | 'FREE' | 'PERCENT';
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

export const MEESHO_COUPONS: Coupon[] = [
  {
    id: 'coupon-1',
    badge: 'UP TO 35% OFF',
    badgeType: 'UP TO',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'APP OFFER',
    title: 'Meesho Coupon Code – Up to 35% Off First Order',
    description: 'Save on your first Meesho purchase with a special app-only offer.',
    points: [
      'Get up to 35% OFF on your first order through the Meesho app.',
      'Available for eligible new customers.',
      'Buy fashion, beauty, home and daily essentials.',
      'A limited-time offer only on the app.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'New Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-2',
    badge: '80% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'FRAGRANCE',
    title: 'Meesho Discount Code – Save 80% on Bellavita Unisex Perfumes',
    description: 'Get huge savings on premium fragrances.',
    points: [
      'Get 80% OFF on Bellavita Unisex Perfumes 40ml.',
      'Buy for ₹160 instead of ₹798.',
      'Good for daily use and for gifting.',
      'Available only for a limited time.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-3',
    badge: '82% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'FRAGRANCE',
    title: 'Meesho Promo Code – Save 82% on BRIT ACCENT Perfume Combo',
    description: 'Add to your fragrance collection for less.',
    points: [
      'Save 82% OFF on the BRIT ACCENT Combo Pack of 4 Eau de Toilette.',
      'Get it for ₹292 instead of ₹1,596.',
      'Includes four long-lasting fragrance variants.',
      'A limited-time Meesho deal.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-4',
    badge: '79% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'FASHION',
    title: 'Meesho Voucher Code – Save 79% on Utility Jacket',
    description: 'Buy stylish fashion at one of the biggest discounts.',
    points: [
      'Get 79% OFF on the Women\'s Black Utility Zip-Up Jacket.',
      'Buy it for just ₹1,449 instead of ₹6,899.',
      'Perfect for casual daily wear.',
      'Available while stock lasts.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-5',
    badge: '77% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'FRAGRANCE',
    title: 'Meesho Offers – Save 77% on BRIT ACCENT Perfume Combo Pack',
    description: 'Give your fragrance collection a fresh look with extra savings.',
    points: [
      'Get 77% OFF on the BRIT ACCENT Combo Pack of 2 Eau de Toilette.',
      'Buy it for ₹182 instead of ₹798.',
      'Suitable for both men and women.',
      'A limited-time offer.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-6',
    badge: '74% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'SKINCARE',
    title: 'Meesho Deals – Save 74% on Ghar Soaps Magic Soap 200g',
    description: 'Stock up on skincare essentials for less.',
    points: [
      'Save 74% OFF on Ghar Soaps Magic Soap 200g.',
      'Get it for ₹255 instead of ₹999.',
      'Made for daily skincare.',
      'Available only for a limited time.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-7',
    badge: '73% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'FRAGRANCE',
    title: 'Meesho Coupon Code – Save 73% on Bellavita Perfumes for Men',
    description: 'Find premium fragrances at a lower price.',
    points: [
      'Get 73% OFF on Bellavita Perfumes for Men 20ml.',
      'Buy for ₹200 instead of ₹748.',
      'Great for daily use or travel.',
      'The offer is valid while stock lasts.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-8',
    badge: '70% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'BABY CARE',
    title: 'Meesho Discount Code – Save 70% on Little Angel Baby Wipes',
    description: 'Save a lot on baby care essentials.',
    points: [
      'Get 70% OFF on Little Angel Baby Wipes.',
      'Buy for ₹271 instead of ₹900.',
      'Soft wipes that are good for daily use.',
      'A limited-time deal.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-9',
    badge: '66% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'FRAGRANCE',
    title: 'Meesho Promo Code – Save 66% on Wildplay Unisex Perfumes',
    description: 'Buy premium fragrances at a low price.',
    points: [
      'Get 66% OFF on Wildplay Unisex Perfumes.',
      'Buy for only ₹136 instead of ₹399.',
      'Suitable for both men and women.',
      'Available only for a limited time.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-10',
    badge: '66% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'GROOMING',
    title: 'Meesho Voucher Code – Save 66% on Muuchstac Face Wash Pack of 3',
    description: 'Upgrade your grooming routine for less.',
    points: [
      'Get 66% OFF on the Muuchstac Ocean Face Wash Pack of 3.',
      'Buy for ₹308 instead of ₹897.',
      'Helps clean dirt, oil and impurities.',
      'Limited-time savings.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-11',
    badge: '63% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'PERSONAL CARE',
    title: 'Meesho Offers – Save 63% on Dabur Red Gel Combo',
    description: 'Take care of your oral hygiene at a lower price.',
    points: [
      'Save 63% OFF on the Dabur Red Gel 150g + 150g Combo.',
      'Get it for ₹101 instead of ₹270.',
      'Includes two toothpaste packs.',
      'Available while supply lasts.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
  {
    id: 'coupon-12',
    badge: '60% OFF',
    badgeType: 'FLAT',
    badgeColor: 'bg-[#9B1D7B]',
    color: '#9B1D7B',
    type: 'BABY CARE',
    title: 'Meesho Deals – Save 60% on Little Angel Baby Diapers',
    description: 'Get trusted baby care products for less.',
    points: [
      'Get 60% OFF on selected Little Angel Baby Diapers.',
      'Prices start at ₹241 instead of ₹598.',
      'Good for daily baby care.',
      'A limited-time offer.',
    ],
    code: '',
    verified: 'Verified',
    userType: 'All Users',
    validTill: '31 Dec 2026'
  },
];
