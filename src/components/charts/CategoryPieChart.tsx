import { memo } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import type { CategoryDatum } from '@/hooks/useAnalytics'
import { capitalize } from '@/utils/formatters'
import { useTheme } from '@/context/ThemeContext'

const COLORS = ['#6366f1', '#14b8a6', '#f59e0b', '#f43f5e', '#8b5cf6', '#0ea5e9', '#84cc16', '#ec4899']

interface CategoryPieChartProps {
  data: CategoryDatum[]
}

function CategoryPieChartBase({ data }: CategoryPieChartProps) {
  const { theme } = useTheme()
  const chartData = data.slice(0, 8).map((d) => ({ name: capitalize(d.category), value: d.count }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={95} paddingAngle={2}>
          {chartData.map((_, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            backgroundColor: theme === 'dark' ? '#0f172a' : '#fff',
            border: `1px solid ${theme === 'dark' ? '#1e293b' : '#e2e8f0'}`,
            borderRadius: 8,
            fontSize: 12,
          }}
        />
        <Legend wrapperStyle={{ fontSize: 11 }} />
      </PieChart>
    </ResponsiveContainer>
  )
}

export const CategoryPieChart = memo(CategoryPieChartBase)
