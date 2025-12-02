import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import type { OptimizationResult as ResultType } from '../../types/api';
import { TrendingUp, Activity, Scale, Info } from 'lucide-react';

interface Props {
    result: ResultType;
    onReset: () => void;
}

const COLORS = ['#6366f1', '#06b6d4', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];

export function OptimizationResult({ result, onReset }: Props) {
    const data = result.portfolio.map(item => ({
        name: item.symbol,
        value: item.weight
    }));

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Metrics Cards */}
            <div className="grid grid-cols-3 gap-4">
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <TrendingUp className="w-4 h-4" />
                        <span className="text-xs font-medium uppercase">기대 수익률</span>
                    </div>
                    <div className="text-xl font-bold text-emerald-400">
                        {(result.metrics.expected_return * 100).toFixed(1)}%
                    </div>
                </div>

                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Activity className="w-4 h-4" />
                        <span className="text-xs font-medium uppercase">리스크 (변동성)</span>
                    </div>
                    <div className="text-xl font-bold text-rose-400">
                        {(result.metrics.risk * 100).toFixed(1)}%
                    </div>
                </div>

                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Scale className="w-4 h-4" />
                        <span className="text-xs font-medium uppercase">샤프 지수</span>
                    </div>
                    <div className="text-xl font-bold text-indigo-400">
                        {result.metrics.sharpe_ratio.toFixed(2)}
                    </div>
                </div>
            </div>

            {/* Chart & Rationale */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Chart */}
                <div className="h-64 bg-slate-800/30 rounded-xl border border-slate-700/50 p-4">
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
                                {data.map((_, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                                itemStyle={{ color: '#f8fafc' }}
                                formatter={(value: number) => `${(value * 100).toFixed(0)}%`}
                            />
                            <Legend verticalAlign="bottom" height={36} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* Rationale */}
                <div className="bg-slate-800/30 rounded-xl border border-slate-700/50 p-5 flex flex-col">
                    <div className="flex items-center gap-2 text-indigo-400 mb-3">
                        <Info className="w-4 h-4" />
                        <h3 className="font-semibold text-sm uppercase">포트폴리오 선정 이유</h3>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">
                        {result.rationale || "선정 이유가 제공되지 않았습니다."}
                    </p>

                    <div className="mt-auto pt-4 flex justify-end">
                        <button
                            onClick={onReset}
                            className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
                        >
                            분석 초기화
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
