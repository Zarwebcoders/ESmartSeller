'use client';

import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const data = [
    { name: 'Pending', value: 12, color: '#2563EB' }, // Blue
    { name: 'Cancelled', value: 1, color: '#2563EB' },
    { name: 'On Delivery', value: 2, color: '#2563EB' },
    { name: 'Delivered', value: 8, color: '#2563EB' }, // Lighter blue in image? sticking to primary for now or variable
];

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100 text-sm">
                <p className="font-semibold text-gray-900">{label}</p>
                <p className="text-primary-600 font-bold">{payload[0].value}</p>
            </div>
        );
    }
    return null;
};

export default function SalesStateChart() {
    return (
        <div className="h-[300px] w-full bg-[#E0E7FF] p-6 rounded-xl flex flex-col">
            <h3 className="text-lg font-bold text-primary-700 mb-6">Sales States</h3>
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={50}>
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#4B5563', fontSize: 11, fontWeight: 600 }}
                            dy={10}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'transparent' }} />
                        <Bar dataKey="value" radius={[6, 6, 6, 6]}>
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div className="flex justify-center gap-4 mt-4 text-[10px] text-gray-600 font-medium">
                {data.map((item) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded bg-blue-600" />
                        {item.name}
                    </div>
                ))}
            </div>
        </div>
    );
}
