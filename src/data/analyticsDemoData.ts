export type DateRangeFilter = 'ALL' | 'H1' | 'H2' | 'Q1' | 'Q2' | 'Q3' | 'Q4';

export type CategoryFilter =
  | 'All'
  | 'Cloud & SaaS'
  | 'Analytics Suites'
  | 'Enterprise Hardware'
  | 'Consulting Services';

export type RegionFilter = 'All' | 'North America' | 'Europe' | 'APAC' | 'LATAM';

export interface SyntheticOrderRecord {
  monthIndex: number; // 1..12
  monthLabel: string;
  quarter: 'Q1' | 'Q2' | 'Q3' | 'Q4';
  half: 'H1' | 'H2';
  category: Exclude<CategoryFilter, 'All'>;
  region: Exclude<RegionFilter, 'All'>;
  revenue: number;
  targetRevenue: number;
  orders: number;
}

export const dateRangeOptions: { id: DateRangeFilter; label: string }[] = [
  { id: 'ALL', label: 'Full Year (Jan–Dec)' },
  { id: 'H1', label: 'H1 (Jan–Jun)' },
  { id: 'H2', label: 'H2 (Jul–Dec)' },
  { id: 'Q1', label: 'Q1 (Jan–Mar)' },
  { id: 'Q2', label: 'Q2 (Apr–Jun)' },
  { id: 'Q3', label: 'Q3 (Jul–Sep)' },
  { id: 'Q4', label: 'Q4 (Oct–Dec)' },
];

export const categoryOptions: CategoryFilter[] = [
  'All',
  'Cloud & SaaS',
  'Analytics Suites',
  'Enterprise Hardware',
  'Consulting Services',
];

export const regionOptions: RegionFilter[] = [
  'All',
  'North America',
  'Europe',
  'APAC',
  'LATAM',
];

const MONTHS = [
  { index: 1, label: 'Jan', quarter: 'Q1' as const, half: 'H1' as const, season: 0.88 },
  { index: 2, label: 'Feb', quarter: 'Q1' as const, half: 'H1' as const, season: 0.92 },
  { index: 3, label: 'Mar', quarter: 'Q1' as const, half: 'H1' as const, season: 1.04 },
  { index: 4, label: 'Apr', quarter: 'Q2' as const, half: 'H1' as const, season: 0.98 },
  { index: 5, label: 'May', quarter: 'Q2' as const, half: 'H1' as const, season: 1.05 },
  { index: 6, label: 'Jun', quarter: 'Q2' as const, half: 'H1' as const, season: 1.14 },
  { index: 7, label: 'Jul', quarter: 'Q3' as const, half: 'H2' as const, season: 1.02 },
  { index: 8, label: 'Aug', quarter: 'Q3' as const, half: 'H2' as const, season: 1.08 },
  { index: 9, label: 'Sep', quarter: 'Q3' as const, half: 'H2' as const, season: 1.18 },
  { index: 10, label: 'Oct', quarter: 'Q4' as const, half: 'H2' as const, season: 1.15 },
  { index: 11, label: 'Nov', quarter: 'Q4' as const, half: 'H2' as const, season: 1.26 },
  { index: 12, label: 'Dec', quarter: 'Q4' as const, half: 'H2' as const, season: 1.34 },
];

const CATEGORIES: {
  name: Exclude<CategoryFilter, 'All'>;
  baseRevenue: number;
  avgOrder: number;
}[] = [
  { name: 'Cloud & SaaS', baseRevenue: 24500, avgOrder: 480 },
  { name: 'Analytics Suites', baseRevenue: 19800, avgOrder: 620 },
  { name: 'Enterprise Hardware', baseRevenue: 15600, avgOrder: 890 },
  { name: 'Consulting Services', baseRevenue: 13200, avgOrder: 740 },
];

const REGIONS: { name: Exclude<RegionFilter, 'All'>; weight: number }[] = [
  { name: 'North America', weight: 0.39 },
  { name: 'Europe', weight: 0.27 },
  { name: 'APAC', weight: 0.22 },
  { name: 'LATAM', weight: 0.12 },
];

// Deterministic synthetic transactional aggregation dataset (192 records: 12 months × 4 categories × 4 regions)
export const syntheticAnalyticsDataset: SyntheticOrderRecord[] = MONTHS.flatMap((m) =>
  CATEGORIES.flatMap((cat, cIdx) =>
    REGIONS.map((reg, rIdx) => {
      const wave = 1 + Math.sin((m.index + cIdx * 2 + rIdx) * 0.65) * 0.08;
      const revenue = Math.round(cat.baseRevenue * m.season * reg.weight * wave);
      const targetRevenue = Math.round(cat.baseRevenue * (0.98 + m.index * 0.022) * reg.weight);
      const orders = Math.max(4, Math.round(revenue / cat.avgOrder));
      return {
        monthIndex: m.index,
        monthLabel: m.label,
        quarter: m.quarter,
        half: m.half,
        category: cat.name,
        region: reg.name,
        revenue,
        targetRevenue,
        orders,
      };
    })
  )
);

export function filterSyntheticDataset(
  dateRange: DateRangeFilter,
  category: CategoryFilter,
  region: RegionFilter
): SyntheticOrderRecord[] {
  return syntheticAnalyticsDataset.filter((row) => {
    const matchesDate =
      dateRange === 'ALL' ||
      (dateRange === 'H1' && row.half === 'H1') ||
      (dateRange === 'H2' && row.half === 'H2') ||
      row.quarter === dateRange;

    const matchesCategory = category === 'All' || row.category === category;
    const matchesRegion = region === 'All' || row.region === region;

    return matchesDate && matchesCategory && matchesRegion;
  });
}
