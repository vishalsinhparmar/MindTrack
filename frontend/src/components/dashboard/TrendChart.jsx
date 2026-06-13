import React from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../ui/Card';

const TrendChart = ({ title, data, type = 'line', series }) => {
  const Chart = type === 'bar' ? BarChart : LineChart;

  return (
    <Card className="shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-lg font-semibold text-gray-950 dark:text-white">{title}</h2>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <Chart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="date" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip />
            <Legend />
            {series.map((item) =>
              type === 'bar' ? (
                <Bar key={item.dataKey} dataKey={item.dataKey} fill={item.color} name={item.name} radius={[6, 6, 0, 0]} />
              ) : (
                <Line
                  key={item.dataKey}
                  type="monotone"
                  dataKey={item.dataKey}
                  stroke={item.color}
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  name={item.name}
                />
              )
            )}
          </Chart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default TrendChart;
