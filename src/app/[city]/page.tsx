import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/LazyBookingModal';
import BookingButton from '@/components/BookingButton';
import { cities, getCityBySlug, getNearestCities } from '@/lib/cities';
import { getRepairsForCity } from '@/lib/repairs';
import { getPostsForCity } from '@/lib/posts';
import { BUSINESS, REVIEW_RATINGS, SERVICE_CALL_FEE } from '@/lib/business';
import { BUSINESS_ID, businessRef, jsonLd } from '@/components/StructuredData';

export async function generateStaticParams() {
  return cities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) return {};

  const description = `Appliance repair in ${city.name}, CT, including ${city.neighborhoods[0]}. $${SERVICE_CALL_FEE} diagnostic waived with repair. Ask about same-day availability.`;

  return {
    // Bare of the brand — the root layout's title template appends it.
    title: `Appliance Repair in ${city.name}, CT`,
    description,
    alternates: { canonical: `https://www.myappliance.us/${city.slug}` },
    openGraph: {
      type: 'website',
      url: `https://www.myappliance.us/${city.slug}`,
      siteName: BUSINESS.name,
      locale: 'en_US',
      title: `Appliance Repair in ${city.name}, CT | ${BUSINESS.shortName}`,
      description,
      images: [
        {
          url: '/images/og-image.jpg',
          width: 1200,
          height: 630,
          alt: `Appliance Repair ${city.name} CT`,
        },
      ],
    },
    // Otherwise every city page inherits the root card, which names Hamden and New Haven.
    twitter: {
      card: 'summary_large_image',
      title: `Appliance Repair in ${city.name}, CT | ${BUSINESS.shortName}`,
      description,
      images: ['/images/og-image.jpg'],
    },
  };
}

const services = [
  {
    name: 'Refrigerator Repair',
    href: '/services/refrigerator-repair',
    desc: 'Cooling issues, ice maker failures, noisy compressors, and more.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2zm0 7h14M9 3v7"
      />
    ),
  },
  {
    name: 'Washer Repair',
    href: '/services/washer-repair',
    desc: "Won't spin, leaking, loud noises, error codes — all makes and models.",
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 8a4 4 0 100 8 4 4 0 000-8zM3 12h1m8-9v1m8 8h1m-9 8v1M5.6 5.6l.7.7m12.1-.7l-.7.7m.7 11.4l-.7-.7M6.3 18.4l-.7-.7"
      />
    ),
  },
  {
    name: 'Dryer Repair',
    href: '/services/dryer-repair',
    desc: 'No heat, long drying times, squeaking, tumbling issues fixed fast.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 3v1m0 16v1M4.22 4.22l.71.71m14.14-.71l-.71.71M3 12h1m16 0h1M4.93 19.78l.71-.71m12.72.71l-.71-.71M12 8a4 4 0 100 8 4 4 0 000-8z"
      />
    ),
  },
  {
    name: 'Dishwasher Repair',
    href: '/services/dishwasher-repair',
    desc: 'Not cleaning, not draining, leaking, door latch problems.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2h-4M9 3a2 2 0 002 2h2a2 2 0 002-2M9 3a2 2 0 012-2h2a2 2 0 012 2"
      />
    ),
  },
  {
    name: 'Oven, Stove & Range Repair',
    href: '/services/oven-range-repair',
    desc: 'Stove burners that won\'t light, uneven heating, broken elements, control boards.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z"
      />
    ),
  },
  {
    name: 'Microwave Repair',
    href: '/services/microwave-repair',
    desc: 'Over-the-range and built-in microwaves that run but won\'t heat, spark, or won\'t start.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M4 5h16a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V7a2 2 0 012-2zm1 3v8h10V8H5zm13 0v1m0 3v1"
      />
    ),
  },
  {
    name: 'Freezer, Ice Maker & Cooktop Repair',
    href: '/services/more-appliances',
    desc: 'Stand-alone freezers, ice makers, and gas, electric, or induction cooktops.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 3v18M3 12h18M5.636 5.636l12.728 12.728M18.364 5.636L5.636 18.364"
      />
    ),
  },
];

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();

  // Six closest towns, not the whole region: a list a resident can use, not a block of names.
  const nearbyCities = getNearestCities(city, 6);
  // Only jobs actually done in this town. Towns with none simply have no section.
  const localRepairs = getRepairsForCity(city.name);
  const guides = getPostsForCity(city.name, 2);

  // The business node itself comes from the footer's StructuredData. This page adds
  // only what is specific to it: the service offered in this city, by that business.
  const cityServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BUSINESS.url}/${city.slug}#service`,
    url: `${BUSINESS.url}/${city.slug}`,
    serviceType: 'Appliance repair',
    name: `Appliance Repair in ${city.name}, CT`,
    description: `Insured repair for refrigerators, washers, dryers, dishwashers, and ovens in ${city.name}, CT. Same-day appointments depend on availability. Repairs include a 90-day parts and labor warranty.`,
    provider: businessRef,
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: { '@type': 'State', name: 'Connecticut' },
    },
    isPartOf: { '@id': BUSINESS_ID },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myappliance.us' },
      {
        '@type': 'ListItem',
        position: 2,
        name: `Appliance Repair ${city.name}`,
        item: `https://www.myappliance.us/${city.slug}`,
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(cityServiceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />
      <Navbar />

      {/* Hero */}
      <section className="bg-white pt-20 border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-blue-600 transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-slate-600 font-medium">Appliance Repair {city.name}</li>
            </ol>
          </nav>

          <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase mb-4">
            {city.county} · In-home appliance repair
          </p>

          <h1 className="text-4xl lg:text-5xl font-bold text-blue-950 leading-tight tracking-tight mb-6">
            Appliance Repair in{' '}
            <span className="text-[#ffb81c]">{city.name}, CT</span>
          </h1>

          <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-2xl">{city.intro}</p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <BookingButton className="inline-flex items-center justify-center gap-2 bg-[#ffb81c] hover:bg-[#e6a619] text-gray-900 font-bold px-8 py-4 text-base transition-colors duration-200 cursor-pointer shadow-md">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
              Schedule a Repair
            </BookingButton>
            <a
              href={BUSINESS.phone.href}
              className="inline-flex items-center justify-center gap-2 border-2 border-blue-950 hover:bg-blue-950 hover:text-white text-blue-950 font-bold px-8 py-4 text-base transition-colors duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              {BUSINESS.phone.display}
            </a>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-500">
            {[
              `${REVIEW_RATINGS.google.rating.toFixed(1)} ★ on Google & Thumbtack`,
              'Fully Insured',
              'Ask about same-day service',
              '90-day parts & labor warranty',
              'OEM parts',
              'Background-checked techs',
            ].map((item) => (
              <span key={item} className="flex items-center gap-1.5">
                <svg
                  className="w-4 h-4 text-[#ffb81c] flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  aria-hidden="true"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-20 bg-blue-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-blue-950 mb-3 text-center">
            Appliances We Repair in {city.name}
          </h2>
          <p className="text-slate-500 text-center mb-10">
            All major brands. OEM parts on board for the most common repairs.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((svc) => {
              const content = (
                <>
                  <div className="w-10 h-10 bg-blue-950 flex items-center justify-center mb-4">
                    <svg
                      className="w-5 h-5 text-[#ffb81c]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      {svc.icon}
                    </svg>
                  </div>
                  <h3 className="font-bold text-blue-950 mb-1.5">{svc.name}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{svc.desc}</p>
                </>
              );

              return svc.href ? (
                <Link
                  key={svc.name}
                  href={svc.href}
                  className="bg-white p-6 border border-blue-100 shadow-sm hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
                >
                  {content}
                </Link>
              ) : (
                <div key={svc.name} className="bg-white p-6 border border-blue-100 shadow-sm">
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-blue-950 mb-12 text-center">
            Why {city.name} Residents Choose Us
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {city.whyUs.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="w-8 h-8 bg-[#ffb81c] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-4 h-4 text-gray-900"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-blue-950 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs done in this town, from the same records the homepage shows. */}
      {localRepairs.length > 0 && (
        <section className="py-16 bg-blue-50 border-t border-blue-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-blue-950 mb-3 text-center">
              Recent Repairs in {city.name}
            </h2>
            <p className="text-slate-500 text-center mb-8 max-w-2xl mx-auto">
              From our service records: the appliance, what the customer reported, and what fixed
              it.
            </p>
            <ul className="grid sm:grid-cols-2 gap-5">
              {localRepairs.map((repair) => (
                <li
                  key={`${repair.brand}-${repair.model}-${repair.date}`}
                  className="bg-white p-6 border border-blue-100 shadow-sm"
                >
                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
                    {repair.category} · {repair.date}
                  </p>
                  <h3 className="font-bold text-blue-950 mb-2">
                    {repair.brand} {repair.model}
                  </h3>
                  <dl className="space-y-2 text-sm leading-relaxed">
                    <div>
                      <dt className="font-semibold text-slate-700">Problem reported</dt>
                      <dd className="text-slate-500">{repair.issue}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-700">Parts replaced</dt>
                      <dd className="text-slate-500">{repair.parts.join(', ')}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-700">Result</dt>
                      <dd className="text-slate-500">{repair.outcome}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Neighborhoods */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-blue-950 mb-3 text-center">
            Neighborhoods We Serve in {city.name}
          </h2>
          <p className="text-slate-500 text-center mb-8 max-w-2xl mx-auto">
            We take repair calls across {city.name}, including the areas below. Not sure your
            street is covered? Call and we&apos;ll confirm before you book.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {city.neighborhoods.map((n) => (
              <span
                key={n}
                className="px-4 py-2 bg-blue-50 border border-blue-100 text-blue-950 text-sm font-medium"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Areas */}
      {nearbyCities.length > 0 && (
        <section className="py-16 bg-blue-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-blue-950 mb-3 text-center">
              Towns Closest to {city.name}
            </h2>
            <p className="text-slate-500 text-center mb-8">
              The nearest towns we also cover. The{' '}
              <Link href="/#coverage" className="font-semibold text-blue-700 underline">
                service area map
              </Link>{' '}
              shows every town.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {nearbyCities.map((c) => (
                <Link
                  key={c.slug}
                  href={`/${c.slug}`}
                  className="px-4 py-2 bg-white border border-blue-200 hover:border-blue-500 hover:text-blue-700 text-slate-600 text-sm font-medium transition-colors duration-200"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Guides: the blog's only inbound links used to be the index page. */}
      <section className="py-16 bg-blue-50 border-t border-blue-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-blue-950 mb-3 text-center">
            Repair Guides for {city.name} Homeowners
          </h2>
          <p className="text-slate-500 text-center mb-8 max-w-2xl mx-auto">
            Written by our technicians from calls across Connecticut. Read before you book; some
            fixes you can check yourself.
          </p>
          <div className="grid sm:grid-cols-2 gap-5">
            {guides.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="bg-white p-6 border border-blue-100 shadow-sm hover:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors"
              >
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-2">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="font-bold text-blue-950 mb-2">{post.seoTitle ?? post.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-blue-950 mb-10 text-center">
            Appliance Repair FAQ — {city.name}
          </h2>
          <div className="space-y-6">
            {city.faqs.map((faq) => (
              <div key={faq.q} className="bg-blue-50 p-6">
                <h3 className="font-bold text-blue-950 mb-2">{faq.q}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-950 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Ready to Schedule Your Repair in {city.name}?
          </h2>
          <p className="text-blue-200 mb-8 max-w-lg mx-auto">
            Ask about same-day availability. Insured technicians, 90-day parts and labor
            warranty, OEM parts on every van.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <BookingButton className="inline-flex items-center justify-center gap-2 bg-[#ffb81c] hover:bg-[#e6a619] text-gray-900 font-bold px-8 py-4 transition-all duration-200 cursor-pointer">
              Book a Repair
            </BookingButton>
            <a
              href={BUSINESS.phone.href}
              className="inline-flex items-center justify-center gap-2 border-2 border-blue-600 hover:border-blue-400 text-white font-bold px-8 py-4 transition-all duration-200"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              {BUSINESS.phone.display}
            </a>
          </div>
        </div>
      </section>

      <BookingModal />
      <Footer />
    </main>
  );
}
