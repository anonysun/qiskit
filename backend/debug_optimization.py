from quantum_engine import fetch_stock_data
import yfinance as yf

tickers = ["AAPL", "PLTR"]
print(f"Testing fetch_stock_data with: {tickers}")

try:
    mu, sigma, daily_returns = fetch_stock_data(tickers)
    
    if mu is None:
        print("fetch_stock_data returned None")
    else:
        print("Success!")
        print("Mu:", mu)
        print("Sigma:", sigma)
        
except Exception as e:
    print(f"Exception calling fetch_stock_data: {e}")

print("-" * 20)
print("Direct yf.download test:")
try:
    data = yf.download(tickers, period="3mo")
    print("Data shape:", data.shape)
    print("Columns:", data.columns)
    print("Head:", data.head())
    
    if 'Adj Close' in data:
        print("Adj Close found")
    else:
        print("Adj Close NOT found")
        
except Exception as e:
    print(f"Direct download error: {e}")
