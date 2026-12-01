import {
  BUSINESS,
  BUSINESS_HOURS,
  EMERGENCY_SERVICE,
  SERVICE_CALL_FEE,
  WARRANTY_STATEMENT,
} from './business';

// Launch switch. While false the page is reachable by direct URL only: it is noindex,
// absent from the sitemap, and not linked from the footer. Set to true only after the
// owner has confirmed the price, the inclusions and the terms below, and the terms
// have had a Connecticut legal review (see CARE_PLAN_TERMS).
export const CARE_PLAN_PUBLISHED = false;

export const CARE_PLAN_PATH = '/care-plan';
export const CARE_PLAN_UPDATED = '2026-12-01';

// Every figure on the page, in the FAQ and in the terms derives from this record.
export const CARE_PLAN = {
  name: 'Appliance Care Plan',
  monthlyPrice: 24.99,
  /** Appliances serviced during the yearly maintenance visit. */
  appliancesPerVisit: 3,
  /** Percent off the labor charge on repairs. */
  laborDiscountPercent: 10,
  /** Monthly payments in one plan year. */
  planYearMonths: 12,
} as const;

export const CARE_PLAN_PRICE = `$${CARE_PLAN.monthlyPrice.toFixed(2)}`;
export const CARE_PLAN_YEARLY_TOTAL = `$${(CARE_PLAN.monthlyPrice * CARE_PLAN.planYearMonths).toFixed(2)}`;

export const CARE_PLAN_BENEFITS = [
  {
    title: 'Yearly maintenance visit',
    badge: 'Once a year',
    description: `A technician comes out once per plan year and services up to ${CARE_PLAN.appliancesPerVisit} appliances of your choice. You get a written note on the condition of each one.`,
  },
  {
    title: 'No diagnostic fee',
    badge: `$0 instead of $${SERVICE_CALL_FEE}`,
    description: `When something breaks, the $${SERVICE_CALL_FEE} service call is waived for members during regular hours, whether or not you go ahead with the repair.`,
  },
  {
    title: `${CARE_PLAN.laborDiscountPercent}% off repair labor`,
    badge: `${CARE_PLAN.laborDiscountPercent}% off`,
    description: `Every repair we do for you while your plan is active gets ${CARE_PLAN.laborDiscountPercent}% off the labor charge. You still approve a written quote before work begins.`,
  },
  {
    title: 'Priority scheduling',
    badge: 'First in line',
    description:
      'Members are offered the earliest open appointment before non-members. Same-day service still depends on technician schedules and parts.',
  },
] as const;

// What the technician does per appliance on the maintenance visit. Maintenance only:
// anything that needs a repair is quoted separately.
export const CARE_PLAN_CHECKLIST = [
  {
    appliance: 'Dryer',
    tasks: [
      'Clean the lint path inside the cabinet',
      'Clean the vent hose and check airflow at the outside vent hood',
      'Inspect the belt, drum rollers and door seal for wear',
    ],
  },
  {
    appliance: 'Refrigerator',
    tasks: [
      'Clean the condenser coils and fan',
      'Check door gaskets for a tight seal',
      'Verify fridge and freezer temperatures',
    ],
  },
  {
    appliance: 'Washer',
    tasks: [
      'Inspect fill and drain hoses for cracks or bulges',
      'Clean the drain pump filter',
      'Check leveling and the door boot or lid seal',
    ],
  },
  {
    appliance: 'Dishwasher',
    tasks: [
      'Clean the filter and spray arms',
      'Check the door seal and drain hose',
      'Run a test cycle and check for leaks',
    ],
  },
  {
    appliance: 'Oven or range',
    tasks: [
      'Verify the oven temperature against the setting',
      'Check igniters or heating elements',
      'Inspect the door gasket and hinges',
    ],
  },
] as const;

export const CARE_PLAN_STEPS = [
  {
    step: '1',
    title: 'Call to join',
    desc: `Call ${BUSINESS.phone.display}. We confirm your address is in our Connecticut service area and set up monthly billing.`,
  },
  {
    step: '2',
    title: 'Pick your appliances',
    desc: `Tell us which ${CARE_PLAN.appliancesPerVisit} appliances you want serviced and we schedule your maintenance visit.`,
  },
  {
    step: '3',
    title: 'We do the visit',
    desc: 'The technician cleans, checks and tests each appliance, then leaves you a written condition note.',
  },
  {
    step: '4',
    title: 'Something breaks later',
    desc: `Call us. No diagnostic fee, priority scheduling, and ${CARE_PLAN.laborDiscountPercent}% off labor on the repair.`,
  },
] as const;

export const CARE_PLAN_COMPARISON = [
  {
    item: 'Diagnostic visit, regular hours',
    standard: `$${SERVICE_CALL_FEE}, waived only if you go ahead with the repair`,
    member: '$0, repair or no repair',
  },
  {
    item: 'Repair labor',
    standard: 'Full price',
    member: `${CARE_PLAN.laborDiscountPercent}% off`,
  },
  {
    item: 'Yearly maintenance visit',
    standard: 'Not included',
    member: `Included, up to ${CARE_PLAN.appliancesPerVisit} appliances`,
  },
  {
    item: 'Scheduling',
    standard: 'Next open appointment',
    member: 'Offered the earliest open appointment first',
  },
  {
    item: 'Warranty on repairs',
    standard: WARRANTY_STATEMENT,
    member: WARRANTY_STATEMENT,
  },
] as const;

export const CARE_PLAN_FAQS = [
  {
    q: 'Does the plan pay for repairs?',
    a: `No. The ${CARE_PLAN.name} is a maintenance membership, not a warranty or insurance. Repairs are quoted in writing and paid for separately. Members pay no diagnostic fee and get ${CARE_PLAN.laborDiscountPercent}% off the labor charge; parts are charged at the regular price.`,
  },
  {
    q: 'What happens on the maintenance visit?',
    a: `A technician cleans, inspects and tests up to ${CARE_PLAN.appliancesPerVisit} appliances you choose, such as cleaning the dryer lint path and vent hose or the refrigerator condenser coils. You get a written note on each appliance. If something needs a repair, you get a written quote and decide whether to go ahead.`,
  },
  {
    q: 'How much does it cost?',
    a: `${CARE_PLAN_PRICE} a month, which comes to ${CARE_PLAN_YEARLY_TOTAL} over a ${CARE_PLAN.planYearMonths}-month plan year. There is no sign-up fee.`,
  },
  {
    q: 'Can I cancel?',
    a: `Yes. Call ${BUSINESS.phone.display} or email ${BUSINESS.email} and billing stops at the end of the month you have paid for. If you cancel after your maintenance visit and before ${CARE_PLAN.planYearMonths} monthly payments, the remaining payments for that plan year are due, because the visit has already been provided.`,
  },
  {
    q: 'Can I combine the member discount with other discounts?',
    a: 'No. One discount applies per service call, so the member labor discount does not combine with the military, first responder, senior, educator or returning customer discounts. You can choose whichever one saves you more on that repair.',
  },
  {
    q: 'Is the evening emergency line included?',
    a: `The plan waives the regular-hours diagnostic fee. Calls on the evening emergency line (${EMERGENCY_SERVICE.from} to ${EMERGENCY_SERVICE.until}) are still charged the $${EMERGENCY_SERVICE.fee} emergency service call. The ${CARE_PLAN.laborDiscountPercent}% labor discount applies to any repair that follows.`,
  },
  {
    q: 'Where is the plan available?',
    a: 'At residential addresses in our Connecticut service area. One plan covers the appliances at one address. Call us to confirm your town is covered.',
  },
] as const;

// DRAFT terms. Not yet reviewed by an attorney. Connecticut regulates agreements that
// promise to repair or replace a product after a failure as "extended warranties"
// (Conn. Gen. Stat. § 42-260), so the plan deliberately promises scheduled maintenance,
// a waived fee, a discount and priority only. Do not add repair or replacement coverage,
// or a longer repair warranty for members, without legal advice.
export const CARE_PLAN_TERMS = [
  `The ${CARE_PLAN.name} is a maintenance membership. It is not a warranty, a service contract or insurance, and it does not pay for repairs, parts or replacement of any appliance.`,
  `The plan costs ${CARE_PLAN_PRICE} a month and renews every month until you cancel. To cancel, call ${BUSINESS.phone.display} or email ${BUSINESS.email}.`,
  `A plan year is ${CARE_PLAN.planYearMonths} monthly payments. If you cancel after your maintenance visit and before the plan year is paid, the remaining payments for that year are due.`,
  `One maintenance visit per plan year, for up to ${CARE_PLAN.appliancesPerVisit} household appliances at the member address, scheduled during regular hours (${BUSINESS_HOURS.display}).`,
  'The maintenance visit covers cleaning, inspection and testing. Any repair found during the visit is quoted in writing and done only if you approve it.',
  `The $${SERVICE_CALL_FEE} diagnostic fee is waived for members during regular hours. The $${EMERGENCY_SERVICE.fee} evening emergency service call still applies.`,
  `The ${CARE_PLAN.laborDiscountPercent}% member discount comes off the labor charge only and cannot be combined with other discounts or offers.`,
  'Priority scheduling means members are offered the earliest open appointment. It does not guarantee same-day service.',
  `Repairs carry our standard ${WARRANTY_STATEMENT}.`,
  'The plan covers one residential address in our Connecticut service area and cannot be transferred to another address without contacting us.',
] as const;
