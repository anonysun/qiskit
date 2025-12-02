import React from 'react';
import { X, AlertTriangle } from 'lucide-react';
import type { Ticker } from '../../data/mockData';

interface PortfolioListProps {
    tickers: Ticker[];
    onRemoveTicker: (symbol: string) => void;
}

export const PortfolioList: React.FC<PortfolioListProps> = ({ tickers, onRemoveTicker }) => {
    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-400">
                <span>Selected Assets</span>
                <span className={`${tickers.length >= 6 ? 'text-rose-400 font-bold' : ''}`}>
                    {tickers.length} / 6 (Quantum Limit)
                </span>
            </div>

            <div className="space-y-2">
                {tickers.map((ticker) => (
                    <div
                        key={ticker.symbol}
                        className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-xl group hover:border-slate-700 transition-all"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300">
                                {ticker.symbol[0]}
                            </div>
                            <div>
                                <div className="font-bold text-sm text-slate-200">{ticker.symbol}</div>
                                <div className="text-xs text-slate-500">{ticker.name}</div>
                            </div>
                        </div>
                        <button
                            onClick={() => onRemoveTicker(ticker.symbol)}
                            className="p-1.5 rounded-lg hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ))}

                {tickers.length === 0 && (
                    <div className="p-8 text-center border-2 border-dashed border-slate-800 rounded-xl">
                        <div className="text-slate-500 text-sm">No assets selected</div>
                        <div className="text-slate-600 text-xs mt-1">Search and add up to 6 tickers</div>
                    </div>
                )}

                {tickers.length >= 6 && (
                    <div className="flex items-center gap-2 p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300 animate-pulse">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Quantum Limit Reached: Max 6 Qubits</span>
                    </div>
                )}
            </div>
        </div>
    );
};
