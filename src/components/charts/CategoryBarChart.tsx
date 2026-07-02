import { memo } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { CategoryDatum } from '@/hooks/useAnalytics'
import { capitalize } from '@/utils/formatters'
import { useTheme } from '@/context/ThemeContext'

interface CategoryBarChartProps {
  data: CategoryDatum[]
}

function CategoryBarChartBase({ data }: CategoryBarChartProps) {
  const { theme } = useTheme()
  const gridColor = theme === 'dark' ? '#1e293b' : '#e2e8f0'
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b'

  const chartData = data.slice(0, 8).map((d) => ({ name: capitalize(d.category), count: d.count }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
        <XAxis
          dataKey="name"
          tick={{ fontSize: 11, fill: textColor }}
          angle={-25}
          textAnchor="end"
          height={60}
          interval={0}
        />
        <YAxis tick={{ fontSize: 11, fill: textColor }} allowDecimals={false} />
        <Tooltip
          cursor={{ fill: theme === 'dark' ? '#1e293b55' : '#f1f5f955' }}
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#0f172a' : '#fff',
            border: `1px solid ${gridColor}`,
            borderRadius: 8,
            fontSize: 12,
          }}
        />
        <Bar dataKey="count" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={40} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export const CategoryBarChart = memo(CategoryBarChartBase)
