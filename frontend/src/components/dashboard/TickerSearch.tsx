import React, { useState, useEffect } from 'react';
import { Search, Plus, Loader2 } from 'lucide-react';
import { api } from '../../api/client';
import type { Ticker } from '../../data/mockData';

interface TickerSearchProps {
    onAddTicker: (ticker: Ticker) => void;
    disabled: boolean;
}

export const TickerSearch: React.FC<TickerSearchProps> = ({ onAddTicker, disabled }) => {
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [results, setResults] = useState<Ticker[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(-1);

    useEffect(() => {
        setSelectedIndex(-1);
    }, [results]);

    useEffect(() => {
        const searchTicker = async () => {
            if (!query) {
                setResults([]);
                return;
            }

            setIsLoading(true);
            try {
                // Debounce could be added here
                const data = await api.search(query);
                setResults(data);
            } catch (error) {
                console.error("Search failed:", error);
                setResults([]);
            } finally {
                setIsLoading(false);
            }
        };

        const timeoutId = setTimeout(searchTicker, 500);
        return () => clearTimeout(timeoutId);
    }, [query]);

    const handleAdd = async (ticker: any) => {
        setIsLoading(true);
        try {
            const quote = await api.getQuote(ticker.symbol);
            onAddTicker(quote);
            setQuery('');
            setIsOpen(false);
            setSelectedIndex(-1);
        } catch (error) {
            console.error("Failed to add ticker:", error);
            alert("Failed to fetch price for " + ticker.symbol);
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (!results.length) return;

        if (e.key === 'ArrowDown') {
            e.preventDefault();
            setSelectedIndex(prev => (prev < results.length - 1 ? prev + 1 : prev));
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (selectedIndex >= 0 && selectedIndex < results.length) {
                handleAdd(results[selectedIndex]);
            } else if (results.length > 0) {
                // Default to first if none selected but Enter pressed? 
                // User asked for "Select with arrow > Enter", implying explicit selection.
                // But usually Enter on search box defaults to first result if none selected.
                // Let's stick to selectedIndex check for safety, or default to 0 if index is -1.
                handleAdd(results[selectedIndex === -1 ? 0 : selectedIndex]);
            }
        }
    };

    return (
        <div className="relative">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                    type="text"
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder={disabled ? "Limit reached (Max 6)" : "Search tickers (e.g. Tesla, SK Hynix)..."}
                    value={query}
                    onChange={(e) => {
                        setQuery(e.target.value);
                        setIsOpen(true);
                    }}
                    onKeyDown={handleKeyDown}
                    onFocus={() => !disabled && setIsOpen(true)}
                    disabled={disabled}
                />
                {isLoading && (
                    <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400 animate-spin" />
                )}
            </div>

            {isOpen && query && !disabled && (
                <div className="absolute w-full mt-2 bg-slate-900 border border-slate-700 rounded-xl shadow-xl overflow-hidden z-20">
                    {results.length > 0 ? (
                        results.map((ticker, index) => (
                            <button
                                key={ticker.symbol}
                                className={`w-full px-4 py-3 flex items-center justify-between transition-colors text-left group ${index === selectedIndex ? 'bg-slate-800 ring-1 ring-inset ring-indigo-500/50' : 'hover:bg-slate-800'
                                    }`}
                                onClick={() => handleAdd(ticker)}
                                onMouseEnter={() => setSelectedIndex(index)}
                            >
                                <div>
                                    <div className="font-bold text-slate-200">{ticker.symbol}</div>
                                    <div className="text-xs text-slate-500">{ticker.name}</div>
                                    <div className="text-xs text-slate-600">{ticker.exch}</div>
                                </div>
                                <Plus className={`w-5 h-5 transition-colors ${index === selectedIndex ? 'text-indigo-400' : 'text-slate-600 group-hover:text-indigo-400'
                                    }`} />
                            </button>
                        ))
                    ) : (
                        !isLoading && <div className="p-4 text-center text-slate-500 text-sm">No results found</div>
                    )}
                </div>
            )}
        </div>
    );
};
