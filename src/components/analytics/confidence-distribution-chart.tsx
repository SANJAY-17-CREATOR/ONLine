'use client';

import { Pie, PieChart, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { analyticsData } from '@/lib/data';

export function ConfidenceDistributionChart() {
  return (
    <div className="h-[350px] w-full">
        <ResponsiveContainer>
            <PieChart>
                <Tooltip 
                    contentStyle={{ 
                        background: 'hsl(var(--card))', 
                        borderColor: 'hsl(var(--border))',
                        borderRadius: 'var(--radius)' 
                    }}
                />
                <Legend layout="vertical" verticalAlign="middle" align="right" iconSize={10} />
                <Pie
                    data={analyticsData.confidenceDistribution}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={60}
                    paddingAngle={5}
                >
                {analyticsData.confidenceDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
                </Pie>
            </PieChart>
        </ResponsiveContainer>
    </div>
  );
}
