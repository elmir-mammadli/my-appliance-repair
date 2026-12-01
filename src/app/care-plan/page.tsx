import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BookingModal from '@/components/LazyBookingModal';
import ServiceFAQ from '@/components/ServiceFAQ';
import { jsonLd } from '@/components/StructuredData';
import { BUSINESS, SERVICE_CALL_FEE } from '@/lib/business';
import {
  CARE_PLAN,
  CARE_PLAN_BENEFITS,
  CARE_PLAN_CHECKLIST,
  CARE_PLAN_COMPARISON,
  CARE_PLAN_FAQS,
  CARE_PLAN_PATH,
  CARE_PLAN_PRICE,
  CARE_PLAN_PUBLISHED,
  CARE_PLAN_STEPS,
  CARE_PLAN_TERMS,
  CARE_PLAN_YEARLY_TOTAL,
} from '@/lib/care-plan';

const url = `${BUSINESS.url}${CARE_PLAN_PATH}`;
// The root template appends the business name; keep the result under 60 characters.
const title = `${CARE_PLAN.name} in Connecticut`;
// Under 160 characters so Google shows it whole.
const description = `Yearly appliance maintenance visit, no $${SERVICE_CALL_FEE} diagnostic fee, ${CARE_PLAN.laborDiscountPercent}% off repair labor and priority scheduling for ${CARE_PLAN_PRICE} a month in Connecticut.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  // Stays out of the index until the plan is launched; see CARE_PLAN_PUBLISHED.
  robots: { index: CARE_PLAN_PUBLISHED, follow: true },
  openGraph: {
    type: 'website',
    url,
    siteName: BUSINESS.name,
    locale: 'en_US',
    title: `${title} | ${BUSINESS.shortName}`,
    description,
    images: [
      {
        url: '/images/appliance-repair-connecticut-og.jpg',
        width: 1200,
        height: 630,
        alt: `${BUSINESS.name} - Connecticut Appliance Repair Services`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${title} | ${BUSINESS.shortName}`,
    description,
    images: ['/images/appliance-repair-connecticut-og.jpg'],
  },
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: BUSINESS.url },
    { '@type': 'ListItem', position: 2, name: CARE_PLAN.name, item: url },
  ],
};

const joinMailto = `mailto:${BUSINESS.email}?subject=${encodeURIComponent(CARE_PLAN.name)}`;

const phoneIcon = (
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
);

function Check({ className = 'text-blue-700' }: { className?: string }) {
  return (
    <svg
      className={`w-5 h-5 flex-shrink-0 mt-0.5 ${className}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function CarePlanPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbSchema) }}
      />

      <Navbar />

      {/* ── Hero ── */}
      <section className="bg-white pt-20 border-b border-slate-100" aria-labelledby="plan-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          {!CARE_PLAN_PUBLISHED && (
            <p className="mb-6 inline-block border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-900">
              Preview. This plan is not open for sign-up yet.
            </p>
          )}

          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
              <li>
                <Link href="/" className="hover:text-blue-700 transition-colors duration-200">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </li>
              <li className="text-blue-900 font-semibold">{CARE_PLAN.name}</li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-16 items-start">
            <div>
              <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase mb-6">
                Connecticut · Maintenance membership
              </p>
              <h1
                id="plan-heading"
                className="text-5xl lg:text-6xl font-bold text-blue-950 leading-[1.1] tracking-tight mb-6"
              >
                Appliance <span className="text-[#ffb81c]">Care Plan</span>
              </h1>
              <p className="text-lg text-slate-500 leading-relaxed mb-8 max-w-2xl">
                One maintenance visit a year for up to {CARE_PLAN.appliancesPerVisit} appliances, no
                ${SERVICE_CALL_FEE} diagnostic fee when something breaks,{' '}
                {CARE_PLAN.laborDiscountPercent}% off repair labor, and first pick of open
                appointments. The plan keeps your appliances maintained; it does not pay for
                repairs.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={BUSINESS.phone.href}
                  className="inline-flex items-center justify-center gap-2 bg-[#ffb81c] hover:bg-[#e6a619] text-gray-900 font-bold px-8 py-4 text-base transition-colors duration-200 cursor-pointer shadow-md"
                >
                  {phoneIcon}
                  Call to join: {BUSINESS.phone.display}
                </a>
                <a
                  href={joinMailto}
                  className="inline-flex items-center justify-center gap-2 border-2 border-blue-950 hover:bg-blue-950 hover:text-white text-blue-950 font-bold px-8 py-4 text-base transition-colors duration-200 cursor-pointer"
                >
                  Email us about the plan
                </a>
              </div>
            </div>

            {/* Price card */}
            <div className="bg-blue-950 text-white p-8 shadow-[6px_6px_0_#ffb81c]">
              <p className="text-sm font-semibold tracking-widest uppercase text-[#ffb81c] mb-4">
                {CARE_PLAN.name}
              </p>
              <p className="flex items-baseline gap-2 mb-1">
                <span className="text-5xl font-bold font-[family-name:var(--font-lexend)]">
                  {CARE_PLAN_PRICE}
                </span>
                <span className="text-blue-200">a month</span>
              </p>
              <p className="text-blue-200 text-sm mb-6">
                {CARE_PLAN_YEARLY_TOTAL} over a {CARE_PLAN.planYearMonths}-month plan year. No
                sign-up fee.
              </p>
              <ul className="space-y-3 border-t border-white/20 pt-6">
                {CARE_PLAN_BENEFITS.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-3">
                    <Check className="text-[#ffb81c]" />
                    <span className="font-semibold">{benefit.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── What you get ── */}
      <section className="py-20 lg:py-28 bg-blue-50" aria-labelledby="benefits-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
              What members get
            </span>
            <h2 id="benefits-heading" className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
              Four things, every plan year
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARE_PLAN_BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white border border-blue-100 shadow-sm p-6 flex flex-col gap-4"
              >
                <span className="self-start bg-[#ffb81c] text-gray-900 text-sm font-extrabold px-3 py-1.5">
                  {benefit.badge}
                </span>
                <h3 className="font-bold text-blue-900 text-lg">{benefit.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Maintenance visit checklist ── */}
      <section className="py-20 lg:py-28 bg-white" aria-labelledby="checklist-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
              The maintenance visit
            </span>
            <h2
              id="checklist-heading"
              className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4"
            >
              What we do on each appliance
            </h2>
            <p className="text-slate-500 max-w-2xl mx-auto">
              Choose any {CARE_PLAN.appliancesPerVisit} of these for your yearly visit. If we find
              something that needs a repair, you get a written quote and decide what to do.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CARE_PLAN_CHECKLIST.map((group) => (
              <div key={group.appliance} className="border border-blue-100 bg-blue-50 p-6">
                <h3 className="font-bold text-blue-900 text-lg mb-4">{group.appliance}</h3>
                <ul className="space-y-3">
                  {group.tasks.map((task) => (
                    <li key={task} className="flex items-start gap-2.5">
                      <Check />
                      <span className="text-slate-600 text-sm leading-relaxed">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Member vs. pay as you go ── */}
      <section className="py-20 lg:py-28 bg-blue-50" aria-labelledby="compare-heading">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
              Side by side
            </span>
            <h2 id="compare-heading" className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
              With the plan and without it
            </h2>
          </div>

          <div className="overflow-x-auto border border-blue-100 bg-white shadow-sm">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="bg-blue-950 text-white">
                  <th scope="col" className="px-6 py-4 font-semibold">
                    <span className="sr-only">Item</span>
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    Pay as you go
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold text-[#ffb81c]">
                    {CARE_PLAN.name}
                  </th>
                </tr>
              </thead>
              <tbody>
                {CARE_PLAN_COMPARISON.map((row) => (
                  <tr key={row.item} className="border-t border-blue-100">
                    <th scope="row" className="px-6 py-4 font-semibold text-blue-900 align-top">
                      {row.item}
                    </th>
                    <td className="px-6 py-4 text-slate-600 align-top">{row.standard}</td>
                    <td className="px-6 py-4 text-blue-900 font-semibold align-top">
                      {row.member}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="py-20 lg:py-28 bg-white" aria-labelledby="steps-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
              How it works
            </span>
            <h2 id="steps-heading" className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
              From joining to your first visit
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CARE_PLAN_STEPS.map((item) => (
              <div key={item.step} className="bg-white border border-blue-100 shadow-sm p-6">
                <div className="w-8 h-8 bg-blue-700 text-white flex items-center justify-center text-sm font-bold mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-blue-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 lg:py-28 bg-blue-50" aria-labelledby="plan-faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 id="plan-faq-heading" className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
              Questions about the plan
            </h2>
          </div>
          <ServiceFAQ faqs={[...CARE_PLAN_FAQS]} />
        </div>
      </section>

      {/* ── Terms ── */}
      <section className="py-20 lg:py-24 bg-white" aria-labelledby="plan-terms-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="plan-terms-heading" className="text-2xl font-bold text-blue-900 mb-6">
            Plan terms
          </h2>
          <ol className="list-decimal pl-5 space-y-3 text-slate-600 text-sm leading-relaxed">
            {CARE_PLAN_TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-slate-500">
            Our general{' '}
            <Link href="/terms" className="font-semibold text-blue-700 underline">
              Terms of Service
            </Link>{' '}
            also apply.
          </p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="py-20 lg:py-28 bg-blue-900" aria-labelledby="plan-cta-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 id="plan-cta-heading" className="text-3xl sm:text-4xl font-bold text-white mb-5">
            Join the {CARE_PLAN.name}
          </h2>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            {CARE_PLAN_PRICE} a month. Call us, we confirm your address is in our service area, and
            we schedule your first maintenance visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={BUSINESS.phone.href}
              className="inline-flex items-center justify-center gap-2 font-bold px-8 py-4 transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 text-gray-900 bg-[#ffb81c] hover:bg-[#e6a619]"
            >
              {phoneIcon}
              Call {BUSINESS.phone.display}
            </a>
            <a
              href={joinMailto}
              className="inline-flex items-center justify-center gap-2 border-2 border-blue-600 hover:border-blue-400 text-white font-bold px-8 py-4 transition-colors duration-200"
            >
              Email us about the plan
            </a>
          </div>
        </div>
      </section>

      <BookingModal />
      <Footer />
    </main>
  );
}
