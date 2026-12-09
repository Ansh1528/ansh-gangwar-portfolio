import React, { useMemo, useState } from 'react';
import { Calendar, DollarSign, Filter, Layers, RotateCcw, ShoppingBag, TrendingUp } from 'lucide-react';
import {
  categoryOptions,
  dateRangeOptions,
  filterSyntheticDataset,
  regionOptions,
  type CategoryFilter,
  type DateRangeFilter,
  type RegionFilter,
} from '@/data/analyticsDemoData';
import { SectionHeading } from '@/components/ui/SectionHeading';
import {
  AnalyticsDashboardGrid,
  type CategoryPoint,
  type MonthlyPoint,
  type RegionPoint,
} from '@/components/charts/AnalyticsDashboardGrid';
import { formatCurrencyUSD, formatNumber } from '@/utils/webgl';
import { RevealOnScroll } from '@/components/animations/RevealOnScroll';

export const AnalyticsDemo: React.FC = () => {
  const [dateRange, setDateRange] = useState<DateRangeFilter>('ALL');
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [region, setRegion] = useState<RegionFilter>('All');

  const filteredRecords = useMemo(
    () => filterSyntheticDataset(dateRange, category, region),
    [dateRange, category, region]
  );

  const kpis = useMemo(() => {
    const totalRevenue = filteredRecords.reduce((acc, r) => acc + r.revenue, 0);
    const totalTarget = filteredRecords.reduce((acc, r) => acc + r.targetRevenue, 0);
    const totalOrders = filteredRecords.reduce((acc, r) => acc + r.orders, 0);
    const aov = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    const variancePct =
      totalTarget > 0 ? ((totalRevenue - totalTarget) / totalTarget) * 100 : 0;

    return {
      totalRevenue,
      totalOrders,
      aov,
      variancePct,
    };
  }, [filteredRecords]);

  const monthlyData = useMemo<MonthlyPoint[]>(() => {
    const map = new Map<number, MonthlyPoint>();
    filteredRecords.forEach((row) => {
      const existing = map.get(row.monthIndex);
      if (existing) {
        existing.revenue += row.revenue;
        existing.target += row.targetRevenue;
        existing.orders += row.orders;
      } else {
        map.set(row.monthIndex, {
          month: row.monthLabel,
          revenue: row.revenue,
          target: row.targetRevenue,
          orders: row.orders,
        });
      }
    });
    return Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .map(([, val]) => val);
  }, [filteredRecords]);

  const categoryData = useMemo<CategoryPoint[]>(() => {
    const map = new Map<Exclude<CategoryFilter, 'All'>, CategoryPoint>();
    filteredRecords.forEach((row) => {
      const existing = map.get(row.category);
      if (existing) {
        existing.revenue += row.revenue;
        existing.orders += row.orders;
      } else {
        map.set(row.category, {
          category: row.category,
          revenue: row.revenue,
          orders: row.orders,
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => b.revenue - a.revenue);
  }, [filteredRecords]);

  const regionData = useMemo<RegionPoint[]>(() => {
    const map = new Map<Exclude<RegionFilter, 'All'>, number>();
    let grandTotal = 0;
    filteredRecords.forEach((row) => {
      grandTotal += row.revenue;
      map.set(row.region, (map.get(row.region) ?? 0) + row.revenue);
    });
    return Array.from(map.entries())
      .map(([reg, revenue]) => ({
        region: reg,
        revenue,
        share: grandTotal > 0 ? (revenue / grandTotal) * 100 : 0,
      }))
      .sort((a, b) => b.revenue - a.revenue);
  }, [filteredRecords]);

  const hasActiveFilters = dateRange !== 'ALL' || category !== 'All' || region !== 'All';

  const handleReset = () => {
    setDateRange('ALL');
    setCategory('All');
    setRegion('All');
  };

  return (
    <section id="analytics-demo" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 · Interactive Analytics Playground"
          title="Data in Action"
          subtitle="Explore how raw sales rows are aggregated into executive KPIs, cross-filtered category trends, and regional benchmarks—modeled after a modern Power BI workspace."
        />

        <RevealOnScroll>
          <div className="rounded-3xl glass-panel border border-sky-400/25 p-5 sm:p-7">
            {/* Demo Banner & Explanation */}
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 lg:flex-row lg:items-center dark:border-slate-800">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  Interactive Analytics Demo — Synthetic Dataset
                </span>
                <p className="max-w-3xl text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-400">
                  Every slicer below filters 192 synthetic monthly-category-region records in real time, recalculating revenue totals, order volume, average order value (AOV), and chart series simultaneously.
                </p>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-slate-400">
                <span>Active Slices:</span>
                <span className="rounded-lg bg-slate-200/80 px-2.5 py-1 font-semibold tabular-nums text-slate-800 dark:bg-slate-800 dark:text-sky-300">
                  {filteredRecords.length} records
                </span>
              </div>
            </div>

            {/* Filter Toolbar */}
            <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-4 sm:grid-cols-2 lg:grid-cols-4 dark:border-slate-800 dark:bg-[#050816]/75">
              <div>
                <label
                  htmlFor="demo-date-range"
                  className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400"
                >
                  <Calendar className="h-3.5 w-3.5 text-sky-400" />
                  Date Range
                </label>
                <select
                  id="demo-date-range"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value as DateRangeFilter)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {dateRangeOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-category"
                  className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400"
                >
                  <Layers className="h-3.5 w-3.5 text-violet-400" />
                  Category
                </label>
                <select
                  id="demo-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryFilter)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {categoryOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === 'All' ? 'All Categories' : opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-region"
                  className="mb-1.5 flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase text-slate-500 dark:text-slate-400"
                >
                  <Filter className="h-3.5 w-3.5 text-cyan-400" />
                  Region
                </label>
                <select
                  id="demo-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value as RegionFilter)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-sky-400 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                >
                  {regionOptions.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === 'All' ? 'All Regions' : opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={!hasActiveFilters}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-sky-400/35 bg-sky-400/12 px-4 py-2 text-sm font-medium text-sky-700 transition-all hover:border-sky-400 disabled:cursor-not-allowed disabled:opacity-45 dark:text-sky-200"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Reset Filters</span>
                </button>
              </div>
            </div>

            {/* Dynamic KPI Cards */}
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-[#050816]/80">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                    Total Revenue
                  </span>
                  <DollarSign className="h-4 w-4 text-sky-400" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">
                  {formatCurrencyUSD(kpis.totalRevenue)}
                </p>
                <p className="mt-1 font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                  {kpis.variancePct >= 0 ? '+' : ''}
                  {kpis.variancePct.toFixed(1)}% vs target baseline
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-[#050816]/80">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                    Total Orders
                  </span>
                  <ShoppingBag className="h-4 w-4 text-violet-400" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">
                  {formatNumber(kpis.totalOrders)}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Synthetic order volume
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-5 dark:border-slate-800 dark:bg-[#050816]/80">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase text-slate-500 dark:text-slate-400">
                    Average Order Value
                  </span>
                  <TrendingUp className="h-4 w-4 text-cyan-400" />
                </div>
                <p className="mt-2 font-display text-2xl font-bold tabular-nums text-slate-900 sm:text-3xl dark:text-white">
                  {formatCurrencyUSD(kpis.aov)}
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Revenue ÷ Orders
                </p>
              </div>
            </div>

            {/* 4 Recharts BI Visuals */}
            <AnalyticsDashboardGrid
              monthlyData={monthlyData}
              categoryData={categoryData}
              regionData={regionData}
              selectedCategory={category}
              selectedRegion={region}
              onSelectCategory={setCategory}
              onSelectRegion={setRegion}
            />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
