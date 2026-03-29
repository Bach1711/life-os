import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const data = [
  { name: 'Pig 1', status: 'Safe', value: 1, color: '#10b981' },
  { name: 'Pig 2', status: 'Safe', value: 1, color: '#10b981' },
  { name: 'Pig 3', status: 'Safe', value: 1, color: '#10b981' },
  { name: 'Wolf', status: 'Defeated', value: 1, color: '#ef4444' },
];

const CharacterStatusChart = () => {
  return (
    <div className="h-[300px] w-full bg-white p-4 rounded-xl shadow-sm border border-slate-200">
      <h3 className="text-sm font-bold text-slate-500 uppercase mb-4">Character Status at End</h3>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend verticalAlign="bottom" height={36}/>
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CharacterStatusChart;
