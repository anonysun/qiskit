from flask import Flask, request, jsonify
from flask_cors import CORS
from quantum_engine import run_vqe_optimization, fetch_stock_data
import numpy as np

app = Flask(__name__)
CORS(app)

@app.route('/')
def home():
    return "Quantum Portfolio Architect Backend is Running!", 200

import requests

@app.route('/api/search', methods=['GET'])
def search_ticker():
    query = request.args.get('q', '')
    if not query:
        return jsonify([])
    
    try:
        # Use Yahoo Finance Autocomplete API
        headers = {'User-Agent': 'Mozilla/5.0'}
        url = f"https://query2.finance.yahoo.com/v1/finance/search?q={query}&quotesCount=5&newsCount=0"
        response = requests.get(url, headers=headers)
        data = response.json()
        
        results = []
        if 'quotes' in data:
            for quote in data['quotes']:
                if 'symbol' not in quote: continue
                
                results.append({
                    "symbol": quote['symbol'],
                    "name": quote.get('shortname', quote.get('longname', quote['symbol'])),
                    "exch": quote.get('exchange', ''),
                    "type": quote.get('quoteType', '')
                    # Price is not returned here to keep it fast
                })
        return jsonify(results)
    except Exception as e:
        print(f"Search error: {e}")
        return jsonify([])

@app.route('/api/quote', methods=['GET'])
def get_quote():
    symbol = request.args.get('symbol', '').upper()
    if not symbol:
        return jsonify({"error": "No symbol provided"}), 400
        
    try:
        import yfinance as yf
        ticker = yf.Ticker(symbol)
        
        # Try fast_info first
        price = None
        try:
            price = ticker.fast_info.last_price
        except:
            pass
            
        if price is None:
            hist = ticker.history(period="1d")
            if not hist.empty:
                price = hist['Close'].iloc[-1]
                
        if price:
            return jsonify({
                "symbol": symbol,
                "price": round(price, 2),
                "change": 0 # Placeholder
            })
        else:
            return jsonify({"error": "Price not found"}), 404
            
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/optimize', methods=['POST'])
def optimize_portfolio():
    data = request.json
    tickers = data.get('tickers', [])
    risk_profile = data.get('risk_profile', 5)
    
    if not tickers or len(tickers) > 6:
        return jsonify({"error": "Invalid number of tickers (1-6 allowed)"}), 400
        
    result = run_vqe_optimization(tickers, risk_profile)
    
    if "error" in result:
        print(f"Optimization error: {result['error']}")
        return jsonify(result), 400
        
    return jsonify(result)

if __name__ == '__main__':
    import os
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('DEBUG', 'False').lower() == 'true'
    app.run(debug=debug, host='0.0.0.0', port=port)
