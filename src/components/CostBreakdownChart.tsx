import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import type { DaySelection } from '../types';
import { formatPrice } from '../utils/calculations';

interface CostBreakdownChartProps {
  dailySelections: DaySelection[];
}

interface ChartPoint {
  day: string;
  Hotel: number;
  Lunch: number;
  Dinner: number;
  total: number;
}

const CustomTooltip: React.FC<{
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}> = ({ active, payload, label }) => {
  if (!active || !payload || payload.length === 0) return null;
  const total = payload.reduce((sum, entry) => sum + (entry.value || 0), 0);

  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-surface px-3.5 py-2.5 shadow-lg text-xs">
      <div className="font-mono font-semibold text-text mb-1.5">{label}</div>
      <div className="space-y-1">
        {payload.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between gap-4 text-text-muted"
          >
            <span className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.name}
            </span>
            <span className="font-mono font-medium text-text tabular-nums">
              {formatPrice(item.value)}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-2 pt-1.5 border-t border-border flex items-center justify-between gap-4 font-semibold text-text">
        <span>Day Total</span>
        <span className="font-mono tabular-nums">{formatPrice(total)}</span>
      </div>
    </div>
  );
};

const CostBreakdownChart: React.FC<CostBreakdownChartProps> = ({
  dailySelections,
}) => {
  if (dailySelections.length === 0) {
    return (
      <div className="p-6 text-center rounded-[var(--radius-md)] border border-dashed border-border text-sm text-text-muted">
        No daily cost data available yet.
      </div>
    );
  }

  const data: ChartPoint[] = dailySelections.map((d, idx) => {
    const hotel = d.hotel?.price ?? 0;
    const lunch = d.lunch?.price ?? 0;
    const dinner = d.dinner?.price ?? 0;
    return {
      day: `Day ${idx + 1}`,
      Hotel: hotel,
      Lunch: lunch,
      Dinner: dinner,
      total: hotel + lunch + dinner,
    };
  });

  const totalHotel = data.reduce((s, x) => s + x.Hotel, 0);
  const totalMeals = data.reduce((s, x) => s + x.Lunch + x.Dinner, 0);
  const avgPerDay =
    data.length > 0 ? (totalHotel + totalMeals) / data.length : 0;

  return (
    <div className="rounded-[var(--radius-md)] border border-border bg-surface p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="font-display text-base sm:text-lg font-semibold text-text">
            Daily Spend Breakdown
          </h4>
          <p className="text-xs text-text-muted">
            Accommodation vs. meal selections per day
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          <div>
            <span className="text-text-muted block">Hotels</span>
            <span className="font-mono font-semibold text-text tabular-nums">
              {formatPrice(totalHotel)}
            </span>
          </div>
          <div className="h-6 w-px bg-border" />
          <div>
            <span className="text-text-muted block">Meals</span>
            <span className="font-mono font-semibold text-text tabular-nums">
              {formatPrice(totalMeals)}
            </span>
          </div>
          <div className="h-6 w-px bg-border" />
          <div>
            <span className="text-text-muted block">Avg / Day</span>
            <span className="font-mono font-semibold text-primary tabular-nums">
              {formatPrice(avgPerDay)}
            </span>
          </div>
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 8, right: 8, left: -12, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="var(--border)"
            />
            <XAxis
              dataKey="day"
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip
              content={<CustomTooltip />}
              cursor={{ fill: 'var(--surface-2)', opacity: 0.6 }}
            />
            <Legend
              wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }}
              iconType="circle"
              iconSize={8}
            />
            <Bar
              dataKey="Hotel"
              stackId="spend"
              fill="var(--primary)"
              radius={[0, 0, 0, 0]}
              maxBarSize={42}
            />
            <Bar
              dataKey="Lunch"
              stackId="spend"
              fill="var(--accent)"
              radius={[0, 0, 0, 0]}
              maxBarSize={42}
            />
            <Bar
              dataKey="Dinner"
              stackId="spend"
              fill="var(--success)"
              radius={[4, 4, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CostBreakdownChart;
