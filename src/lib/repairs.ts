// Job records from completed service calls, entered by the owner. Each entry is one real
// visit: never add a job that did not happen, and never change a town to fill a gap.
// The homepage shows all of them; a town page shows only the jobs done in that town.
export interface Repair {
  brand: string;
  model: string;
  issue: string;
  parts: string[];
  outcome: string;
  /** "Town, CT" */
  location: string;
  date: string;
  category: string;
  color: string;
  links?: { href: string; label: string }[];
}

export const repairs: Repair[] = [
  {
    brand: 'Gas Dryer',
    model: 'Heating Element Replacement',
    issue: 'Dryer not heating: suspected failed heating element',
    parts: ['Heating element'],
    outcome: 'Heating element replaced. Dryer back to full temperature within one cycle.',
    location: 'Naugatuck, CT',
    date: 'Aug 2026',
    category: 'Dryer',
    color: 'sky',
  },
  {
    brand: 'GE',
    model: 'JGBS30DEK1WW, Gas Range',
    issue: 'Burner not igniting: clicking but no flame',
    parts: ['Igniter assembly'],
    outcome: 'Igniter replaced. Burner lights reliably on the first click.',
    location: 'Naugatuck, CT',
    date: 'Jul 2026',
    category: 'Oven & Range',
    color: 'orange',
  },
  {
    brand: 'LG',
    model: 'DLG3401W, Gas Dryer',
    issue: 'Lint trap housing cracked: customer-sourced replacement part was the wrong fit',
    parts: ['OEM lint trap housing', 'Lint screen guide'],
    outcome: 'Correct OEM part sourced and installed. Trap seats properly, no more lint bypass.',
    location: 'North Haven, CT',
    date: 'Jul 2026',
    category: 'Dryer',
    color: 'sky',
  },
  {
    brand: 'GE',
    model: 'Top-Freezer Refrigerator',
    issue: 'Frost building up in freezer: fridge section not holding temperature',
    parts: ['Defrost heater', 'Defrost thermostat'],
    outcome: 'Defrost system repaired. Frost cleared and both compartments back to proper temp.',
    location: 'New Britain, CT',
    date: 'Aug 2026',
    category: 'Refrigerator',
    color: 'indigo',
  },
  {
    brand: 'Samsung',
    model: 'Front-Load Washer',
    issue: 'Startup beeping followed by 4C error code',
    parts: ['Water inlet valve screen', 'Fill hose'],
    outcome: 'Cleared restricted water inlet and reseated supply hose. Cycle starts clean, no more 4C.',
    location: 'New Haven, CT',
    date: 'Aug 2026',
    category: 'Washer',
    color: 'blue',
    links: [
      { href: '/services/washer-repair', label: 'Washer repair' },
      { href: '/new-haven', label: 'Service in New Haven' },
    ],
  },
  {
    brand: 'Thor',
    model: 'Electric Range',
    issue: 'Botched prior repair by another company: loose wiring, arcing, burners stuck on or unresponsive',
    parts: ['Infinite switches', 'Terminal block wiring'],
    outcome: 'Rewired and replaced damaged switches. Every burner independently tested safe before leaving.',
    location: 'Hamden, CT',
    date: 'Aug 2026',
    category: 'Oven & Range',
    color: 'orange',
  },
  {
    brand: 'Samsung',
    model: 'Top-Load Washer',
    issue: 'Washer not running: suspected drive belt failure',
    parts: ['Drive belt'],
    outcome: 'Belt replaced. Washer spins and drains normally through a full cycle.',
    location: 'Seymour, CT',
    date: 'Aug 2026',
    category: 'Washer',
    color: 'blue',
  },
  {
    brand: 'Refrigerator',
    model: 'Ice Maker Repair',
    issue: 'Ice maker not dispensing ice',
    parts: ['Ice maker auger motor'],
    outcome: 'Auger motor replaced. Ice maker dispensing normally again.',
    location: 'Hamden, CT',
    date: 'Aug 2026',
    category: 'Refrigerator',
    color: 'indigo',
    links: [
      { href: '/services/refrigerator-repair', label: 'Refrigerator repair' },
      { href: '/hamden', label: 'Service in Hamden' },
    ],
  },
];

export function getRepairsForCity(cityName: string): Repair[] {
  return repairs.filter((repair) => repair.location === `${cityName}, CT`);
}
