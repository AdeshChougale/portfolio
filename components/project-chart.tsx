"use client"

import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, LabelList } from "recharts"

interface ChartData {
  name: string
  accuracy: number
}

interface ProjectChartProps {
  data: ChartData[]
}

export function ProjectChart({ data }: ProjectChartProps) {

  // Different shades of blue for bars
  const blueShades = [
    "#3b82f6",   // blue-500
    "#2563eb",   // blue-600
    "#1d4ed8",   // blue-700
    "#60a5fa",   // blue-400
    "#93c5fd",   // blue-300
  ]

  return (
    <div className="w-full h-48 md:h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 40, left: 0, bottom: 0 }}>

          <XAxis type="number" domain={[0, 100]} hide />

          {/* BLUE AXIS TEXT */}
          <YAxis
            type="category"
            dataKey="name"
            width={90}
            tick={{ fill: "#2563eb", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />

          {/* BLUE BARS */}
          <Bar dataKey="accuracy" radius={[0, 6, 6, 0]} barSize={22}>
            {data.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={blueShades[index % blueShades.length]}
              />
            ))}

            {/* BLUE PERCENT LABEL */}
            <LabelList
              dataKey="accuracy"
              position="right"
              formatter={(value: number) => `${value}%`}
              style={{
                fill: "#2563eb",
                fontSize: 12,
                fontWeight: 600,
              }}
            />
          </Bar>

        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
