from quantum_engine import run_vqe_optimization
import pandas as pd
import numpy as np
from unittest.mock import MagicMock, patch

# Mock fetch_stock_data to avoid external API calls and ensure deterministic data
@patch('quantum_engine.fetch_stock_data')
def test_rationale_generation(mock_fetch):
    print("Testing Rationale Generation...")
    
    # Setup mock data
    tickers = ["AAPL", "GOOGL", "MSFT", "AMZN"]
    
    # Create dummy returns (mu) and covariance (sigma)
    # AAPL: High return, High risk
    # GOOGL: Medium return, Medium risk
    # MSFT: Low return, Low risk
    # AMZN: Negative return
    
    mu_data = {
        "AAPL": 0.30,  # 30%
        "GOOGL": 0.15, # 15%
        "MSFT": 0.10,  # 10%
        "AMZN": -0.05  # -5%
    }
    
    # Simple diagonal covariance for testing (uncorrelated)
    sigma_data = np.diag([0.04, 0.02, 0.01, 0.03]) # Variances
    
    mu = pd.Series(mu_data)
    sigma = pd.DataFrame(sigma_data, index=tickers, columns=tickers)
    daily_returns = pd.DataFrame(columns=tickers) # Dummy
    
    mock_fetch.return_value = (mu, sigma, daily_returns)
    
    # Run optimization
    # Budget 2. Expect AAPL (High Return) and MSFT (Low Risk) maybe? 
    # Or AAPL + GOOGL for max return if risk tolerance is high.
    
    print("\n--- Case 1: High Risk Tolerance (Risk Profile 10) ---")
    result = run_vqe_optimization(tickers, risk_profile=10, budget=2)
    
    if "error" in result:
        print("Error:", result["error"])
    else:
        print("Selected Portfolio:", [item['symbol'] for item in result['portfolio']])
        print("Rationale:", result.get('rationale', 'N/A'))
        
    print("\n--- Case 2: Low Risk Tolerance (Risk Profile 1) ---")
    result = run_vqe_optimization(tickers, risk_profile=1, budget=2)
    
    if "error" in result:
        print("Error:", result["error"])
    else:
        print("Selected Portfolio:", [item['symbol'] for item in result['portfolio']])
        print("Rationale:", result.get('rationale', 'N/A'))

if __name__ == "__main__":
    test_rationale_generation()
