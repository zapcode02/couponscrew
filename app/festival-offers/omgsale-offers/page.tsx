import type { Metadata } from 'next';
import OmgSaleOffers from './_components/OmgSaleOffers';

export const metadata: Metadata = {
  title: 'OMG Sale Offers 2026 — Best Meesho Sale Deals, Coupon Codes & Discounts | CouponsCrew',
  description: 'Find the best OMG Sale offers and Meesho sale deals for 2026. Up to 80% off on fashion, beauty, home and electronics. Verified OMG Sale coupon codes from CouponsCrew.',
  keywords: ['omg sale 2026', 'meesho omg sale', 'omg sale offers', 'meesho sale', 'omg sale coupon codes', 'meesho deals', 'omg sale discounts india'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/omgsale-offers' },
  openGraph: {
    title: 'OMG Sale Offers 2026 — Best Meesho Sale Deals, Coupon Codes & Discounts',
    description: 'Find the best OMG Sale offers and Meesho sale deals for 2026. Up to 80% off on fashion, beauty, home and electronics. Verified OMG Sale coupon codes from CouponsCrew.',
    url: 'https://www.couponscrew.com/festival-offers/omgsale-offers',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520275/OMG_Sale_guxdvn.webp', width: 1200, height: 630, alt: 'OMG Sale Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'OMG Sale Offers 2026 — Best Meesho Sale Deals, Coupon Codes & Discounts',
    description: 'Find the best OMG Sale offers and Meesho sale deals for 2026. Verified OMG Sale coupon codes from CouponsCrew.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520275/OMG_Sale_guxdvn.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function OmgSaleOffersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/omgsale-offers#webpage',
        url: 'https://www.couponscrew.com/festival-offers/omgsale-offers',
        name: 'OMG Sale Offers 2026 — Best Meesho Sale Deals, Coupon Codes & Discounts | CouponsCrew',
        description: 'Find the best OMG Sale offers and Meesho sale deals for 2026. Up to 80% off on fashion, beauty, home and electronics.',
        datePublished: '2026-01-01',
        dateModified: '2026-01-01',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/omgsale-offers#collection',
        name: 'OMG Sale Offers 2026',
        description: 'A curated collection of the best Meesho OMG Sale deals and coupon codes from top brands.',
        url: 'https://www.couponscrew.com/festival-offers/omgsale-offers',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/omgsale-offers#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'OMG Sale Offers 2026', item: 'https://www.couponscrew.com/festival-offers/omgsale-offers' },
        ],
      },
      {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/omgsale-offers#faq',
          mainEntity: [
            { '@type': 'Question', name: 'What is the OMG Sale?', acceptedAnswer: { '@type': 'Answer', text: 'The OMG Sale is a sale name that several brands and platforms have used for their own events. It is not a single official sale run by one company.' } },
            { '@type': 'Question', name: 'When is the OMG Sale in 2027?', acceptedAnswer: { '@type': 'Answer', text: 'There is no fixed date. Each store sets and announces its own dates, usually a few days ahead. Check the store\'s page or this page for current offers.' } },
            { '@type': 'Question', name: 'Which stores run an OMG Sale?', acceptedAnswer: { '@type': 'Answer', text: 'Different stores have run OMG-branded sales over the years, including shopping platforms and beauty and personal-care brands. Check each store\'s page to see whether a sale is live.' } },
            { '@type': 'Question', name: 'Is there an OMG Sale coupon code?', acceptedAnswer: { '@type': 'Answer', text: 'Some stores have used a code for their own OMG Sale, but codes differ by store and change between sales. Use a code that has been verified for the sale you are shopping in.' } },
            { '@type': 'Question', name: 'Are OMG Sale discounts genuine?', acceptedAnswer: { '@type': 'Answer', text: 'Many are, but not all. Compare the sale price with the usual price before you buy, and read the terms on exchanges and returns.' } },
            { '@type': 'Question', name: 'Can I stack an OMG Sale coupon with bank offers?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the store. Some allow both, while others allow only one. The terms on the offer page will say.' } },
            { '@type': 'Question', name: 'How do I know if an OMG Sale coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Sale codes can end quickly, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <OmgSaleOffers />
    </>
  );
}
