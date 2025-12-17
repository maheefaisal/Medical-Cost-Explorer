"use client";

import React from 'react';
import { BarChart as ReBarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Card } from '@/components/ui/Card';
import { MedicalRecord, regions } from '@/data/mockData';

interface RegionBarChartProps {
    data: MedicalRecord[];
    className?: string;
}

export const RegionBarChart = ({ data, className }: RegionBarChartProps) => {
    // Aggregate charges by region
    const regionData = regions.map((region) => {
        const records = data.filter((r) => r.region === region);
        const avgCharges = records.reduce((acc, curr) => acc + curr.charges, 0) / (records.length || 1);
        return {
            name: region.charAt(0).toUpperCase() + region.slice(1),
            avgCharges: Math.round(avgCharges),
            count: records.length,
        };
    });

    // Google Colors: Blue, Red, Yellow, Green
    const colors = ['#4285F4', '#EA4335', '#FBBC05', '#34A853'];

    return (
        <Card className={className}>
            <h3 className="text-xl font-medium text-gray-800 mb-4 font-sans">Average Cost by Region</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ReBarChart data={regionData}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                        <XAxis dataKey="name" tick={{ fill: '#5f6368', fontSize: 12 }} />
                        <YAxis tick={{ fill: '#5f6368', fontSize: 12 }} />
                        <Tooltip
                            formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Avg Cost']}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #dadce0', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
                        />
                        <Bar dataKey="avgCharges" radius={[4, 4, 0, 0]}>
                            {regionData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                            ))}
                        </Bar>
                    </ReBarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};
