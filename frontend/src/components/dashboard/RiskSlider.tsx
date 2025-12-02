import React from 'react';

interface RiskSliderProps {
    value: number;
    onChange: (value: number) => void;
}

export const RiskSlider: React.FC<RiskSliderProps> = ({ value, onChange }) => {
    return (
        <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Risk Profile</h2>
                <div className="px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold">
                    Level {value}
                </div>
            </div>

            <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={value}
                onChange={(e) => onChange(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />

            <div className="flex justify-between text-xs text-slate-500 font-medium">
                <span>Conservative (1)</span>
                <span>Aggressive (10)</span>
            </div>

            <div className="text-xs text-slate-400 bg-slate-900 p-3 rounded-lg border border-slate-800">
                {value <= 3 && "Focus on stability and capital preservation."}
                {value > 3 && value <= 7 && "Balanced approach seeking moderate growth."}
                {value > 7 && "High growth potential with higher volatility tolerance."}
            </div>
        </div>
    );
};
