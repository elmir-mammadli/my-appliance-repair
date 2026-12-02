import { test, expect } from '@playwright/test';
import { NAV_LOCATIONS, NAV_SERVICES } from '../src/lib/nav';
import { cities } from '../src/lib/cities';
import { services } from '../src/lib/services';
import { SERVICE_AREA_TOWNS } from '../src/lib/business';

const groupHrefs = (heading: string) =>
  NAV_LOCATIONS.find((g) => g.heading === heading)!
    .items.flatMap((i) => (i.href ? [i.href] : []));

test('services menu lists every service page, with its live subtitle', () => {
  expect(NAV_SERVICES.map((s) => s.href).sort()).toEqual(
    services.map((s) => `/services/${s.slug}`).sort(),
  );
  for (const item of NAV_SERVICES) {
    const service = services.find((s) => `/services/${s.slug}` === item.href)!;
    expect(item.label).toBe(service.title);
    expect(item.description).toBe(service.subtitle);
    expect(item.icon).toBe(service.icon);
  }
});

test('locations menu lists every Connecticut city page under its region, and nothing else', () => {
  expect(NAV_LOCATIONS.map((g) => g.heading)).toEqual(['Greater New Haven', 'Greater Hartford']);
  for (const region of ['Greater New Haven', 'Greater Hartford']) {
    expect(groupHrefs(region).sort()).toEqual(
      cities.filter((c) => c.region === region).map((c) => `/${c.slug}`).sort(),
    );
  }
  for (const item of NAV_LOCATIONS.flatMap((g) => g.items).filter((i) => i.href)) {
    expect(item.label).toBe(cities.find((c) => `/${c.slug}` === item.href)!.name);
  }
});

test('locations menu names every service-area town exactly once', () => {
  const labels = NAV_LOCATIONS.flatMap((g) => g.items.map((i) => i.label));
  expect([...labels].sort()).toEqual([...SERVICE_AREA_TOWNS].sort());
});

test('a town is linked if and only if it has a page', () => {
  for (const item of NAV_LOCATIONS.flatMap((g) => g.items)) {
    const city = cities.find((c) => c.name === item.label);
    expect(item.href, item.label).toBe(city ? `/${city.slug}` : undefined);
  }
});
