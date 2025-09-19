
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { VQRecord } from '../types';

interface VQHistoryChartProps {
    data: VQRecord[];
}

const VQHistoryChart: React.FC<VQHistoryChartProps> = ({ data }) => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <LineChart
                data={data}
                margin={{
                    top: 5,
                    right: 30,
                    left: 0,
                    bottom: 5,
                }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                <XAxis dataKey="month" tick={{ fill: 'rgb(100 116 139)' }} />
                <YAxis domain={[0, 100]} tick={{ fill: 'rgb(100 116 139)' }} />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                        borderColor: '#334155',
                        borderRadius: '0.5rem'
                    }}
                    labelStyle={{ color: '#cbd5e1' }}
                />
                <Legend />
                <Line 
                    type="monotone" 
                    dataKey="vq" 
                    name="VQ Score"
                    stroke="#22c55e" 
                    strokeWidth={3} 
                    activeDot={{ r: 8 }} 
                    dot={{ r: 5, fill: '#22c55e' }}
                />
            </LineChart>
        </ResponsiveContainer>
    );
};

export default VQHistoryChart;
