"use client";

import React from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Label } from 'recharts';
import { Card } from '@/components/ui/Card';
import { MedicalRecord } from '@/data/mockData';

interface ScatterPlotProps {
    data: MedicalRecord[];
    className?: string;
}

export const ScatterPlot = ({ data, className }: ScatterPlotProps) => {
    return (
        <Card className={className}>
            <h3 className="text-xl font-medium text-gray-800 mb-4 font-sans">BMI vs. Medical Cost</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                        <XAxis type="number" dataKey="bmi" name="BMI" unit=" kg/m²" tick={{ fill: '#5f6368', fontSize: 12 }}>
                            <Label value="BMI (Body Mass Index)" offset={-10} position="insideBottom" style={{ fill: '#5f6368' }} />
                        </XAxis>
                        <YAxis type="number" dataKey="charges" name="Charges" unit="$" tick={{ fill: '#5f6368', fontSize: 12 }}>
                            <Label value="Medical Charges ($)" angle={-90} position="insideLeft" style={{ fill: '#5f6368' }} />
                        </YAxis>
                        <Tooltip
                            cursor={{ strokeDasharray: '3 3' }}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #dadce0', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}
                        />
                        {/* Using Google Blue #4285F4 */}
                        <Scatter name="Records" data={data} fill="#4285F4" fillOpacity={0.6} />
                    </ScatterChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};
