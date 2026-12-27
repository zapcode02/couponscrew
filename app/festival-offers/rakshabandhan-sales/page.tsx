import type { Metadata } from 'next';
import RakshaBandhanOffers from './_components/RakshaBandhanOffers';

export const metadata: Metadata = {
  title: 'Raksha Bandhan Offers 2026 — Best Deals, Coupon Codes & Gifts | CouponsCrew',
  description: 'Find the best Raksha Bandhan 2026 offers, gift deals and coupon codes. Raksha Bandhan is on August 28, 2026. Up to 70% off on gifts, gadgets, fashion and beauty from Amazon, Flipkart and Myntra.',
  keywords: ['raksha bandhan offers 2026', 'rakhi gifts', 'raksha bandhan sale', 'rakhi gift ideas', 'raksha bandhan coupon codes', 'rakhi deals 2026', 'raksha bandhan discounts india'],
  alternates: { canonical: 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales' },
  openGraph: {
    title: 'Raksha Bandhan Offers 2026 — Best Deals, Coupon Codes & Gifts',
    description: 'Find the best Raksha Bandhan 2026 offers, gift deals and coupon codes. August 28, 2026. Up to 70% off from Amazon, Flipkart and Myntra.',
    url: 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales',
    siteName: 'CouponsCrew',
    images: [{ url: 'https://res.cloudinary.com/dqjlffxja/image/upload/v1789519911/Raksha_Bandhan_wpscfy.webp', width: 1200, height: 630, alt: 'Raksha Bandhan Offers 2026' }],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Raksha Bandhan Offers 2026 — Best Deals, Coupon Codes & Gifts',
    description: 'Find the best Raksha Bandhan 2026 offers, gift deals and coupon codes. Verified promo codes from CouponsCrew.',
    images: ['https://res.cloudinary.com/dqjlffxja/image/upload/v1789519911/Raksha_Bandhan_wpscfy.webp'],
  },
  robots: { index: true, follow: true },
  other: { 'geo.region': 'IN' },
};

export default function RakshaBandhanSalesPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales#webpage',
        url: 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales',
        name: 'Raksha Bandhan Offers 2026 — Best Deals, Coupon Codes & Gifts | CouponsCrew',
        description: 'Find the best Raksha Bandhan 2026 offers, gift deals and coupon codes. August 28, 2026.',
        datePublished: '2026-08-28',
        dateModified: '2026-08-28',
        inLanguage: 'en-IN',
        isPartOf: { '@type': 'WebSite', '@id': 'https://www.couponscrew.com/#website' },
      },
      {
        '@type': 'CollectionPage',
        '@id': 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales#collection',
        name: 'Raksha Bandhan Offers 2026',
        description: 'A curated collection of the best Raksha Bandhan 2026 gift deals and coupon codes from Amazon, Flipkart, Myntra, Nykaa and Puma.',
        url: 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales',
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales#breadcrumb',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.couponscrew.com' },
          { '@type': 'ListItem', position: 2, name: 'Festival Offers', item: 'https://www.couponscrew.com/festival-offers' },
          { '@type': 'ListItem', position: 3, name: 'Raksha Bandhan Offers 2026', item: 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales' },
        ],
      },
     {
          '@type': 'FAQPage',
          '@id': 'https://www.couponscrew.com/festival-offers/rakshabandhan-sales#faq',
          mainEntity: [
            { '@type': 'Question', name: 'When is Raksha Bandhan 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Raksha Bandhan 2027 is on Tuesday, August 17, 2027, in India. The rakhi can be tied in the morning, until about 12:58 PM in New Delhi.' } },
            { '@type': 'Question', name: 'Why do some websites show a different date?', acceptedAnswer: { '@type': 'Answer', text: 'Raksha Bandhan follows the Purnima tithi, which starts on August 16 and ends on August 17. Panchangs for different cities and countries can place the festival on either day. In India, August 17 is the date, and in the United States it is August 16.' } },
            { '@type': 'Question', name: 'What is Bhadra, and does it affect Raksha Bandhan 2027?', acceptedAnswer: { '@type': 'Answer', text: 'Bhadra is a period traditionally avoided for tying a rakhi. In 2027, the New Delhi panchang says Bhadra is over before sunrise on August 17, so the morning is free of it. Check your local panchang for your city.' } },
            { '@type': 'Question', name: 'When do Raksha Bandhan 2027 sales start?', acceptedAnswer: { '@type': 'Answer', text: 'Most rakhi offers begin in late July or early August and build through the final week. Gifting and delivery offers peak in the days before August 17.' } },
            { '@type': 'Question', name: 'Is Raksha Bandhan a public holiday?', acceptedAnswer: { '@type': 'Answer', text: 'It is a public or restricted holiday in some Indian states, and not a national holiday. Check your state\'s holiday list.' } },
            { '@type': 'Question', name: 'How early should I order a rakhi for someone abroad?', acceptedAnswer: { '@type': 'Answer', text: 'Order as early as you can, ideally two weeks or more before August 17, since international shipping takes longer and delays are common near the festival.' } },
            { '@type': 'Question', name: 'How do I know if a Raksha Bandhan coupon code on CouponsCrew is still valid?', acceptedAnswer: { '@type': 'Answer', text: 'CouponsCrew verifies coupon codes before listing them. A code shown as active was working when it was checked. Codes can expire mid-sale, so apply them soon after you find one that suits your order.' } },
          ],
        },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <RakshaBandhanOffers />
    </>
  );
}
