import yfinance as yf

print("Starting debug...")
try:
    ticker = yf.Ticker("PLTR")
    print(f"Ticker created: {ticker}")
    
    # Try history first as it's more reliable
    print("Fetching history...")
    hist = ticker.history(period="1d")
    print(f"History:\n{hist}")
    
    if not hist.empty:
        print(f"Last Close: {hist['Close'].iloc[-1]}")
    
    print("Fetching fast_info...")
    info = ticker.fast_info
    print(f"Fast Info keys: {info.keys()}")
    
    if 'last_price' in info:
        print(f"Last Price: {info.last_price}")
    else:
        print("last_price not in fast_info")

except Exception as e:
    print(f"Error: {e}")
print("Debug finished.")
