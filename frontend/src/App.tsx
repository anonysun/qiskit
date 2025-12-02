import { useState } from 'react';
import { Layout } from './components/layout/Layout';
import { TickerSearch } from './components/dashboard/TickerSearch';
import { PortfolioList } from './components/dashboard/PortfolioList';
import { RiskSlider } from './components/dashboard/RiskSlider';
import { api } from './api/client';
import type { Ticker } from './data/mockData';
import { Play, Loader2 } from 'lucide-react';

import { OptimizationResult } from './components/dashboard/OptimizationResult';
import type { OptimizationResult as ResultType } from './types/api';

function App() {
  const [tickers, setTickers] = useState<Ticker[]>([]);
  const [riskLevel, setRiskLevel] = useState(7);
  const [isShaking, setIsShaking] = useState(false);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResult, setOptimizationResult] = useState<ResultType | null>(null);

  const handleAddTicker = (ticker: Ticker) => {
    if (tickers.some(t => t.symbol === ticker.symbol)) return; // Prevent duplicates

    if (tickers.length >= 6) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return;
    }
    setTickers([...tickers, ticker]);
  };

  const handleRemoveTicker = (symbol: string) => {
    setTickers(tickers.filter(t => t.symbol !== symbol));
  };

  const handleOptimize = async () => {
    if (tickers.length === 0) return;

    setIsOptimizing(true);
    try {
      const result = await api.optimize(tickers.map(t => t.symbol), riskLevel);
      setOptimizationResult(result);
    } catch (error: any) {
      console.error('Optimization failed:', error);
      alert(`Optimization Error: ${error.message}`);
      setIsOptimizing(false);
    } finally {
      setIsOptimizing(false);
    }
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Ticker Search & Chart Area */}
          <div className="space-y-6">
            <TickerSearch
              onAddTicker={handleAddTicker}
              disabled={tickers.length >= 6}
            />

            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 min-h-[400px]">
              <h2 className="text-lg font-semibold mb-4">시장 분석 및 최적화</h2>

              {optimizationResult ? (
                <OptimizationResult
                  result={optimizationResult}
                  onReset={() => setOptimizationResult(null)}
                />
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl gap-4">
                  <span>종목을 추가하고 최적화 버튼을 눌러 VQE를 실행하세요</span>
                  {tickers.length > 0 && (
                    <button
                      onClick={handleOptimize}
                      disabled={isOptimizing}
                      className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isOptimizing ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          양자 VQE 실행 중...
                        </>
                      ) : (
                        <>
                          <Play className="w-5 h-5 fill-current" />
                          최적화 실행
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Portfolio List & Controls */}
          <div className={`transition-transform ${isShaking ? 'animate-shake' : ''}`}>
            <div className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">포트폴리오 구성</h2>
                {tickers.length > 0 && (
                  <button
                    onClick={() => setTickers([])}
                    className="text-xs text-slate-400 hover:text-rose-400 transition-colors"
                  >
                    목록 초기화
                  </button>
                )}
              </div>
              <PortfolioList
                tickers={tickers}
                onRemoveTicker={handleRemoveTicker}
              />
            </div>
          </div>

          <RiskSlider value={riskLevel} onChange={setRiskLevel} />
        </div>
      </div>
    </Layout>
  );
}

export default App;
