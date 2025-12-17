"use client";

import React, { useState, useMemo } from 'react';
import { mockData, regions } from '@/data/mockData';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { RegionBarChart } from '@/components/charts/BarChart';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Filter, Users, DollarSign, Activity } from 'lucide-react';

export default function Dashboard() {
    const [selectedRegion, setSelectedRegion] = useState<string>('all');
    const [smokerFilter, setSmokerFilter] = useState<'all' | 'yes' | 'no'>('all');
    const [ageRange, setAgeRange] = useState<[number, number]>([18, 64]);

    const filteredData = useMemo(() => {
        return mockData.filter(record => {
            const regionMatch = selectedRegion === 'all' || record.region === selectedRegion;
            const smokerMatch = smokerFilter === 'all' || (smokerFilter === 'yes' ? record.smoker : !record.smoker);
            const ageMatch = record.age >= ageRange[0] && record.age <= ageRange[1];
            return regionMatch && smokerMatch && ageMatch;
        });
    }, [selectedRegion, smokerFilter, ageRange]);

    const stats = useMemo(() => {
        const total = filteredData.length;
        const avgCost = total > 0 ? filteredData.reduce((acc, r) => acc + r.charges, 0) / total : 0;
        const smokers = filteredData.filter(r => r.smoker).length;
        return { total, avgCost, smokers };
    }, [filteredData]);

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 space-y-8">
            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/60 p-6 rounded-3xl backdrop-blur-md shadow-sm">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <Filter className="text-brand-500" /> Dashboard
                    </h1>
                    <p className="text-gray-500">Slice and dice the data your way.</p>
                </div>

                <div className="flex flex-wrap gap-4">
                    <select
                        className="px-4 py-2 rounded-xl border-2 border-brand-100 focus:border-brand-400 bg-white/80 outline-none"
                        value={selectedRegion}
                        onChange={(e) => setSelectedRegion(e.target.value)}
                    >
                        <option value="all">All Regions</option>
                        {regions.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>

                    <select
                        className="px-4 py-2 rounded-xl border-2 border-brand-100 focus:border-brand-400 bg-white/80 outline-none"
                        value={smokerFilter}
                        onChange={(e) => setSmokerFilter(e.target.value as any)}
                    >
                        <option value="all">All Habits</option>
                        <option value="yes">Smoker</option>
                        <option value="no">Non-Smoker</option>
                    </select>

                    <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-xl border-2 border-brand-100">
                        <span className="text-sm text-gray-500">Age:</span>
                        <input
                            type="range"
                            min="18" max="64"
                            value={ageRange[1]}
                            onChange={(e) => setAgeRange([18, parseInt(e.target.value)])}
                            className="w-24 accent-brand-500"
                        />
                        <span className="text-sm font-medium">{ageRange[0]}-{ageRange[1]}</span>
                    </div>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="flex items-center gap-4 bg-gradient-to-br from-blue-50 to-white">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600"><Users size={24} /></div>
                    <div>
                        <p className="text-sm text-gray-500">Total Patients</p>
                        <p className="text-2xl font-bold">{stats.total}</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4 bg-gradient-to-br from-green-50 to-white">
                    <div className="p-3 bg-green-100 rounded-full text-green-600"><DollarSign size={24} /></div>
                    <div>
                        <p className="text-sm text-gray-500">Avg. Charges</p>
                        <p className="text-2xl font-bold">${stats.avgCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4 bg-gradient-to-br from-pink-50 to-white">
                    <div className="p-3 bg-pink-100 rounded-full text-pink-600"><Activity size={24} /></div>
                    <div>
                        <p className="text-sm text-gray-500">Smokers</p>
                        <p className="text-2xl font-bold">{stats.smokers} <span className="text-sm font-normal text-gray-400">({((stats.smokers / stats.total) * 100).toFixed(1)}%)</span></p>
                    </div>
                </Card>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ScatterPlot data={filteredData} className="min-h-[400px]" />
                <RegionBarChart data={filteredData} className="min-h-[400px]" />
            </div>
        </div>
    );
}
