import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatCurrencyUSD, formatNumber } from '@/utils/webgl';
import type { CategoryFilter, RegionFilter } from '@/data/analyticsDemoData';

export interface MonthlyPoint {
  month: string;
  revenue: number;
  target: number;
  orders: number;
}

export interface CategoryPoint {
  category: Exclude<CategoryFilter, 'All'>;
  revenue: number;
  orders: number;
}

export interface RegionPoint {
  region: Exclude<RegionFilter, 'All'>;
  revenue: number;
  share: number;
}

interface AnalyticsDashboardGridProps {
  monthlyData: MonthlyPoint[];
  categoryData: CategoryPoint[];
  regionData: RegionPoint[];
  selectedCategory: CategoryFilter;
  selectedRegion: RegionFilter;
  onSelectCategory: (cat: CategoryFilter) => void;
  onSelectRegion: (reg: RegionFilter) => void;
}

const CHART_COLORS = ['#38BDF8', '#22D3EE', '#8B5CF6', '#10B981'];

interface TooltipPayloadEntry {
  name?: string;
  value?: number;
  color?: string;
}

const CustomChartTooltip: React.FC<{
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string;
  isCurrency?: boolean;
}> = ({ active, payload, label, isCurrency = true }) => {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-sky-400/35 bg-[#050816]/95 px-3.5 py-2.5 text-xs text-slate-100 shadow-xl backdrop-blur-md">
      {label && <p className="mb-1.5 font-mono text-[11px] font-semibold text-sky-300">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color || '#38BDF8' }}
              />
              {entry.name}:
            </span>
            <span className="font-mono font-semibold tabular-nums text-white">
              {typeof entry.value === 'number'
                ? isCurrency
                  ? formatCurrencyUSD(entry.value)
                  : formatNumber(entry.value)
                : entry.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AnalyticsDashboardGrid: React.FC<AnalyticsDashboardGridProps> = ({
  monthlyData,
  categoryData,
  regionData,
  selectedCategory,
  selectedRegion,
  onSelectCategory,
  onSelectRegion,
}) => {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* 1. Revenue Trend Line / Area Chart */}
      <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/75 p-4 sm:p-5 dark:border-slate-800 dark:bg-[#050816]/75">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Revenue Trend
            </h4>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Monthly synthetic sales trajectory
            </p>
          </div>
          <span className="rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] text-sky-600 dark:text-sky-300">
            LINE / AREA
          </span>
        </div>
        <div className="h-[245px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="revAreaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.38} />
                  <stop offset="95%" stopColor="#38BDF8" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `$${Math.round(Number(v) / 1000)}k`}
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomChartTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#38BDF8"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#revAreaFill)"
                activeDot={{ r: 5, fill: '#22D3EE', stroke: '#050816', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Category-wise Sales Bar Chart */}
      <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/75 p-4 sm:p-5 dark:border-slate-800 dark:bg-[#050816]/75">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Category-wise Sales
            </h4>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Click a bar to cross-filter category
            </p>
          </div>
          <span className="rounded-md border border-violet-400/30 bg-violet-400/10 px-2 py-0.5 font-mono text-[10px] text-violet-600 dark:text-violet-300">
            BAR
          </span>
        </div>
        <div className="h-[245px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryData} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
              <XAxis
                dataKey="category"
                tickFormatter={(val: string) => val.split(' ')[0]}
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `$${Math.round(Number(v) / 1000)}k`}
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomChartTooltip />} />
              <Bar
                dataKey="revenue"
                name="Category Sales"
                radius={[8, 8, 0, 0]}
                cursor="pointer"
                onClick={(_, index) => {
                  const cat = categoryData[index]?.category;
                  if (!cat) return;
                  onSelectCategory(selectedCategory === cat ? 'All' : cat);
                }}
              >
                {categoryData.map((entry, idx) => {
                  const dimmed = selectedCategory !== 'All' && selectedCategory !== entry.category;
                  return (
                    <Cell
                      key={entry.category}
                      fill={CHART_COLORS[idx % CHART_COLORS.length]}
                      fillOpacity={dimmed ? 0.32 : 0.92}
                    />
                  );
                })}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Regional Distribution Donut Chart */}
      <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/75 p-4 sm:p-5 dark:border-slate-800 dark:bg-[#050816]/75">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Regional Distribution
            </h4>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Click a slice or pill to filter region
            </p>
          </div>
          <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[10px] text-cyan-600 dark:text-cyan-300">
            DONUT
          </span>
        </div>
        <div className="grid items-center gap-3 sm:grid-cols-5">
          <div className="h-[225px] min-w-0 sm:col-span-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={regionData}
                  dataKey="revenue"
                  nameKey="region"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={82}
                  paddingAngle={4}
                  cursor="pointer"
                  onClick={(_, index) => {
                    const reg = regionData[index]?.region;
                    if (!reg) return;
                    onSelectRegion(selectedRegion === reg ? 'All' : reg);
                  }}
                >
                  {regionData.map((entry, idx) => {
                    const dimmed = selectedRegion !== 'All' && selectedRegion !== entry.region;
                    return (
                      <Cell
                        key={entry.region}
                        fill={CHART_COLORS[idx % CHART_COLORS.length]}
                        fillOpacity={dimmed ? 0.3 : 0.94}
                        stroke="transparent"
                      />
                    );
                  })}
                </Pie>
                <Tooltip content={<CustomChartTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2 sm:col-span-2">
            {regionData.map((item, idx) => {
              const active = selectedRegion === item.region;
              return (
                <button
                  key={item.region}
                  type="button"
                  onClick={() => onSelectRegion(active ? 'All' : item.region)}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-all ${
                    active
                      ? 'border-sky-400 bg-sky-400/12'
                      : 'border-slate-200/80 hover:border-sky-400/40 dark:border-slate-800'
                  }`}
                >
                  <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: CHART_COLORS[idx % CHART_COLORS.length] }}
                    />
                    {item.region}
                  </span>
                  <span className="font-mono font-semibold tabular-nums text-sky-600 dark:text-sky-300">
                    {item.share.toFixed(1)}%
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Monthly Performance Comparison */}
      <div className="min-w-0 rounded-2xl border border-slate-200/80 bg-white/75 p-4 sm:p-5 dark:border-slate-800 dark:bg-[#050816]/75">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100">
              Monthly Performance Comparison
            </h4>
            <p className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
              Actual revenue vs benchmark target
            </p>
          </div>
          <span className="rounded-md border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[10px] text-emerald-600 dark:text-emerald-300">
            COMPARISON
          </span>
        </div>
        <div className="h-[225px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData} margin={{ top: 8, right: 12, left: -8, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.16)" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={(v) => `$${Math.round(Number(v) / 1000)}k`}
                tick={{ fill: '#94A3B8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomChartTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', fontFamily: 'JetBrains Mono' }} />
              <Bar dataKey="revenue" name="Actual Revenue" fill="#38BDF8" radius={[5, 5, 0, 0]} />
              <Bar dataKey="target" name="Target Baseline" fill="#8B5CF6" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
