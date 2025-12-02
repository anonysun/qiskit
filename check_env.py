try:
    import yfinance
    import qiskit
    import flask
    with open("env_status.txt", "w") as f:
        f.write("Imports successful")
except Exception as e:
    with open("env_status.txt", "w") as f:
        f.write(f"Import failed: {e}")
