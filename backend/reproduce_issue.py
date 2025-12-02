from quantum_engine import run_vqe_optimization
import traceback

tickers = ["AAPL", "PLTR", "TSLA", "GOOGL", "SCHG"]
risk_profile = 7

print(f"Running optimization with: {tickers}")
try:
    result = run_vqe_optimization(tickers, risk_profile)
    with open("test_result.txt", "w") as f:
        if "error" in result:
            f.write(f"Error returned: {result['error']}")
        else:
            f.write("Success!\n")
            f.write(str(result))
except Exception as e:
    with open("test_result.txt", "w") as f:
        f.write(f"Exception: {str(e)}\n")
        traceback.print_exc(file=f)
