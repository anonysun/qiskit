export interface PortfolioItem {
    symbol: string;
    weight: number;
}

export interface Metrics {
    expected_return: number;
    risk: number;
    sharpe_ratio: number;
}

export interface OptimizationResult {
    portfolio: PortfolioItem[];
    metrics: Metrics;
    rationale?: string;
}
