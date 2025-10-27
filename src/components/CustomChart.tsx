import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Person } from '../types/game';

interface CustomChartProps {
  data: Person[];
}

export const CustomChart: React.FC<CustomChartProps> = ({ data }) => {
  if (!data || !data.length) return null;

  const neighborhoods = [...new Set(data.map(p => p.neighborhood))];
  const chartData = data.map(person => ({
    ...person,
    neighborhoodIndex: neighborhoods.indexOf(person.neighborhood),
    color: person.gender === 'זכר' ? '#3B82F6' : '#EC4899'
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <ScatterChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis 
          dataKey="age" 
          type="number" 
          domain={['dataMin - 1', 'dataMax + 1']}
          tick={{ fontSize: 10 }}
          label={{ value: 'גיל', position: 'insideBottom', offset: -5 }}
        />
        <YAxis 
          dataKey="neighborhoodIndex" 
          type="number" 
          domain={[0, neighborhoods.length - 1]}
          tick={{ fontSize: 12 }}
          tickFormatter={(value) => neighborhoods[value] ? neighborhoods[value].split(' ')[0] : ''}
          label={{ value: 'שכונה', angle: -90, position: 'insideLeft' }}
        />
        <Tooltip content={({ payload }) => {
          if (payload && payload[0]) {
            const data = payload[0].payload;
            return (
              <div className="bg-white p-2 border rounded shadow-lg text-right text-xs">
                <div>{data.name}</div>
                <div>גיל: {data.age}</div>
                <div>מגדר: {data.gender}</div>
                <div>שכונה: {data.neighborhood}</div>
              </div>
            );
          }
          return null;
        }} />
        <Scatter dataKey="neighborhoodIndex">
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Scatter>
      </ScatterChart>
    </ResponsiveContainer>
  );
};