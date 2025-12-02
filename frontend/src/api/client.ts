const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const api = {
    search: async (query: string) => {
        const response = await fetch(`${API_BASE_URL}/search?q=${query}`);
        return response.json();
    },
    getQuote: async (symbol: string) => {
        const response = await fetch(`${API_BASE_URL}/quote?symbol=${symbol}`);
        if (!response.ok) throw new Error('Failed to fetch quote');
        return response.json();
    },
    optimize: async (tickers: string[], riskProfile: number) => {
        const response = await fetch(`${API_BASE_URL}/optimize`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ tickers, risk_profile: riskProfile }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Optimization failed');
        }

        return response.json();
    },
};
