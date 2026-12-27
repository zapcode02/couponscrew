import type { Metadata } from 'next';
import PaytmSaleOffers from './_components/PaytmSaleOffers';

export const metadata: Metadata = {
  title: 'Paytm Sale Offers 2026 — Best Paytm Mall Deals, Cashback & Coupon Codes | CouponsCrew',
  description: 'Find the best Paytm Sale offers, Paytm Mall deals and cashback for 2026. Up to 70% off + extra Paytm cashback on Amazon, Flipkart, Swiggy and Zomato. Verified promo codes from CouponsCrew.',
  keywords: ['paytm sale 2026', 'paytm mall sale', 'paytm cashback offers', 'paytm sale coupon codes', 'paytm upi cashback', 'paytm deals india', 'paytm sale discounts'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/paytm-sales' },
  openGraph: {
    title: 'Paytm Sale Offers 2026 — Best Paytm Mall Deals, Cashback & Coupon Codes',
    description: 'Find the best Paytm Sale offers, Paytm Mall deals and cashback for 2026. Up to 70% off + extra Paytm cashback on Amazon, Flipkart, Swiggy and Zomato.',
    url: 'https://www.couponscrew.com/festival-offers/paytm-sales',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789520210/Paytm_Sale_lyiwai.webp', width: 1200, height: 630, alt: 'Paytm Sale Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Paytm Sale Offers 2026 — Best Paytm Mall Deals, Cashback & Coupon Codes',
    description: 'Find the best Paytm Sale offers and Paytm cashback deals for 2026. Verified promo codes from CouponsCrew.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789520210/Paytm_Sale_lyiwai.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function PaytmSalesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/paytm-sales#webpage',
        url: 'https://www.couponscrew.com/festival-offers/paytm-sales',
        name: 'Paytm Sale Offers 2026 — Best Paytm Mall Deals, Cashback & Coupon Codes | CouponsCrew',
        description: 'Find the best Paytm Sale offers, Paytm Mall deals and cashback for 2026.',
        datePublished: '2026-01-01',
        dateModified: '2026-01-01',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/paytm-sales#collection',
        name: 'Paytm Sale Offers 2026',
        description: 'A curated collection of the best Paytm Mall sale deals and Paytm cashback offers from top platforms.',
        url: 'https://www.couponscrew.com/festival-offers/paytm-sales',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/paytm-sales#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'Paytm Sale Offers 2026', item: 'https://www.couponscrew.com/festival-offers/paytm-sales' },
        ],
      },
      {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/paytm-sales#faq',
          mainEntity: [
            { '@type': 'Question', name: 'When is the Paytm sale in 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Paytm does not follow a single fixed sale date. It runs campaigns around festivals and holidays and keeps ongoing offers throughout the year. Check this page or the Paytm app for current offers.' } },
            { '@type': 'Question', name: 'What can I save on with Paytm offers?', acceptedAnswer: { '@type': 'Answer', text: 'Offers commonly cover flights, buses, trains, mobile and DTH recharges, and bill payments. The available offers change over time.' } },
            { '@type': 'Question', name: 'Is there a Paytm coupon code for new users?', acceptedAnswer: { '@type': 'Answer', text: 'Paytm has regularly run first-booking and new user offers on travel and payments. Eligibility and terms vary, so check the offer details before you book.' } },
            { '@type': 'Question', name: 'Is cashback credited immediately?', acceptedAnswer: { '@type': 'Answer', text: 'Not always. Some cashback is credited after the transaction is complete, and the amount, form, and timing depend on the offer\'s terms.' } },
            { '@type': 'Question', name: 'Can I use more than one Paytm offer on the same booking?', acceptedAnswer: { '@type': 'Answer', text: 'It depends on the offer. Many allow only one promo code per transaction, and bank offers may be separate. The offer terms will say whether they can be combined.' } },
            { '@type': 'Question', name: 'Is it safe to use Paytm coupon codes from coupon sites?', acceptedAnswer: { '@type': 'Answer', text: 'Use verified codes and apply them only inside the Paytm app or website. Never share your PIN, OTP, or card details with anyone offering a code.' } },
            { '@type': 'Question', name: 'How do I know if a Paytm coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire quickly or reach their usage limit, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PaytmSaleOffers />
    </>
  );
}
