export interface Ticker {
    symbol: string;
    name: string;
    price: number;
    change: number;
    exch?: string;
}

export const SAMPLE_TICKERS: Ticker[] = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 189.45, change: 1.25 },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 420.55, change: 0.89 },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 172.30, change: -0.45 },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 178.15, change: 1.12 },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 950.02, change: 2.54 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 175.35, change: -1.20 },
    { symbol: 'META', name: 'Meta Platforms', price: 485.20, change: 1.50 },
    { symbol: 'AMD', name: 'Advanced Micro Devices', price: 160.50, change: 0.75 },
    { symbol: 'INTC', name: 'Intel Corp.', price: 35.40, change: -0.80 },
    { symbol: 'QCOM', name: 'Qualcomm Inc.', price: 168.90, change: 0.60 },
];
