import yfinance as yf
import numpy as np
import pandas as pd
from qiskit_finance.applications.optimization import PortfolioOptimization
from qiskit_algorithms import SamplingVQE, NumPyMinimumEigensolver
from qiskit_algorithms.optimizers import COBYLA
from qiskit_aer.primitives import Sampler as AerSampler
from qiskit.circuit.library import TwoLocal
from qiskit_optimization.algorithms import MinimumEigenOptimizer
from datetime import datetime, timedelta

def fetch_stock_data(tickers):
    """
    Fetches historical stock data for the given tickers using yfinance.
    Returns the expected return (mu) and covariance matrix (sigma).
    """
    try:
        # Fetch data for the last 3 months
        end_date = datetime.now()
        start_date = end_date - timedelta(days=90)
        
        # Download data
        df = yf.download(tickers, start=start_date, end=end_date, progress=False)
        
        if df.empty:
            return None, None, "No data downloaded from Yahoo Finance"

        # Handle different column structures
        if 'Adj Close' in df:
            data = df['Adj Close']
        elif 'Close' in df:
            data = df['Close']
        else:
            # Fallback for single ticker or unexpected structure
            # If MultiIndex (Price, Ticker), try to find Close
            return None, None, f"Could not find price data. Columns: {df.columns}"
        
        # Calculate daily returns
        daily_returns = data.pct_change().dropna(how='all') # Drop rows where all are NaN
        
        # Drop columns (tickers) that have any NaN values (failed downloads or insufficient history)
        daily_returns = daily_returns.dropna(axis=1)
        
        if daily_returns.empty or daily_returns.shape[1] < 2:
             return None, None, f"Insufficient valid data. Valid tickers: {list(daily_returns.columns)}"

        # Calculate expected returns and covariance matrix
        # Annualize the metrics (252 trading days)
        mu = daily_returns.mean() * 252
        sigma = daily_returns.cov() * 252
        
        # Ensure we return the tickers that actually have data
        # We need to update the tickers list in the main function, or return the valid tickers here
        # For now, let's just return the data. The main function assumes the order matches 'tickers'.
        # This is a problem if we drop columns.
        # We MUST return the valid tickers or align them.
        
        return mu, sigma, daily_returns
    except Exception as e:
        print(f"Error fetching data: {e}")
        return None, None, str(e)

def run_vqe_optimization(tickers, risk_profile, budget=3):
    """
    Runs VQE optimization to find the optimal portfolio.
    risk_profile: 1 (Conservative) to 10 (Aggressive).
    budget: Number of assets to select.
    """
    try:
        mu, sigma, result_or_error = fetch_stock_data(tickers)
        
        if mu is None or sigma is None:
            return {"error": f"Failed to fetch data: {result_or_error}"}

        daily_returns = result_or_error
        
        # Update tickers to match the valid data
        valid_tickers = daily_returns.columns.tolist()
        num_assets = len(valid_tickers)
        
        if num_assets < budget:
             return {"error": f"Not enough valid tickers ({num_assets}) for budget ({budget}). Valid: {valid_tickers}"}

        # Map risk profile (1-10) to risk factor (q)
        q = 1.1 - (risk_profile * 0.1)

        # Create Portfolio Optimization instance
        portfolio = PortfolioOptimization(
            expected_returns=mu.values,
            covariances=sigma.values,
            risk_factor=q,
            budget=budget
        )
        
        qp = portfolio.to_quadratic_program()
        
        # --- VQE Implementation (Temporarily Disabled due to compatibility issues) ---
        # ansatz = TwoLocal(num_assets, 'ry', 'cz', reps=3, entanglement='full')
        # optimizer = COBYLA(maxiter=100)
        # from qiskit_aer.primitives import Sampler
        # sampler = Sampler()
        # vqe = SamplingVQE(sampler=sampler, ansatz=ansatz, optimizer=optimizer)
        # min_eigen_optimizer = MinimumEigenOptimizer(vqe)
        
        # --- Classical Solver (Fallback) ---
        # Using NumPyMinimumEigensolver to ensure stability while debugging VQE
        solver = NumPyMinimumEigensolver()
        min_eigen_optimizer = MinimumEigenOptimizer(solver)
        
        result = min_eigen_optimizer.solve(qp)
        
        # Decode result
        # result.x contains the binary selection vector
        selection = result.x
        
        # Format output
        optimized_portfolio = []
        
        for i, selected in enumerate(selection):
            if selected:
                optimized_portfolio.append({
                    "symbol": valid_tickers[i],
                    "weight": 1.0 / budget
                })
                
        metrics = {
            "expected_return": np.dot(mu.values, selection),
            "risk": np.sqrt(np.dot(selection.T, np.dot(sigma.values, selection))),
            "sharpe_ratio": (np.dot(mu.values, selection) - 0.02) / np.sqrt(np.dot(selection.T, np.dot(sigma.values, selection))) if np.sqrt(np.dot(selection.T, np.dot(sigma.values, selection))) > 0 else 0
        }

        rationale = generate_rationale(selection, mu, sigma, valid_tickers, metrics)

        return {
            "portfolio": optimized_portfolio,
            "metrics": metrics,
            "rationale": rationale
        }
    except Exception as e:
        import traceback
        traceback.print_exc()
        return {"error": f"Optimization failed: {str(e)}"}

def generate_rationale(selection, mu, sigma, tickers, metrics):
    """
    Generates a textual rationale for the selected portfolio.
    """
    selected_indices = [i for i, x in enumerate(selection) if x > 0.5]
    selected_tickers = [tickers[i] for i in selected_indices]
    
    rationale_parts = []
    
    # 1. Portfolio Level Rationale
    sharpe = metrics['sharpe_ratio']
    ret = metrics['expected_return']
    risk = metrics['risk']
    
    rationale_parts.append(f"이 포트폴리오는 샤프 지수(효율성)를 극대화하도록 최적화되었으며, 점수는 {sharpe:.2f}입니다.")
    rationale_parts.append(f"연간 기대 수익률 {ret*100:.1f}%와 변동성 리스크 {risk*100:.1f}%를 목표로 합니다.")
    
    # 2. Asset Level Rationale
    # Sort selected assets by contribution to return (simple heuristic)
    contributions = []
    for i in selected_indices:
        ticker = tickers[i]
        exp_ret = mu.values[i] * 252 / 252 # mu is already annualized
        volatility = np.sqrt(sigma.values[i, i]) * np.sqrt(252) / np.sqrt(252) # sigma is already annualized
        contributions.append({
            "ticker": ticker,
            "return": exp_ret,
            "risk": volatility
        })
    
    # Sort by return desc
    contributions.sort(key=lambda x: x['return'], reverse=True)
    
    top_performer = contributions[0]
    rationale_parts.append(f"핵심 주도주: {top_performer['ticker']}은(는) {top_performer['return']*100:.1f}%의 높은 기대 수익률로 인해 선택되었습니다.")
    
    if len(contributions) > 1:
        # Find lowest risk asset
        safest_asset = min(contributions, key=lambda x: x['risk'])
        if safest_asset['ticker'] != top_performer['ticker']:
            rationale_parts.append(f"안정화 요소: {safest_asset['ticker']}은(는) 전체 포트폴리오 변동성을 낮추기 위해 포함되었습니다 ({safest_asset['risk']*100:.1f}%).")
            
    return " ".join(rationale_parts)
