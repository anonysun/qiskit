import numpy as np
from qiskit_algorithms import SamplingVQE
from qiskit_algorithms.optimizers import COBYLA
from qiskit_aer.primitives import Sampler as AerSampler
from qiskit.circuit.library import TwoLocal
from qiskit_optimization.algorithms import MinimumEigenOptimizer
from qiskit_finance.applications.optimization import PortfolioOptimization

def test_vqe():
    print("Setting up VQE test...")
    try:
        # Mock data
        num_assets = 4
        budget = 2
        mu = np.array([0.1, 0.2, 0.15, 0.05])
        sigma = np.array([
            [0.01, 0.001, 0.0, 0.0],
            [0.001, 0.02, 0.001, 0.0],
            [0.0, 0.001, 0.015, 0.0],
            [0.0, 0.0, 0.0, 0.01]
        ])
        q = 1.0

        print("Creating PortfolioOptimization...")
        portfolio = PortfolioOptimization(
            expected_returns=mu,
            covariances=sigma,
            risk_factor=q,
            budget=budget
        )
        qp = portfolio.to_quadratic_program()
        print("Quadratic Program created.")

        print("Setting up VQE components...")
        ansatz = TwoLocal(num_assets, 'ry', 'cz', reps=3, entanglement='full')
        optimizer = COBYLA(maxiter=100)
        sampler = AerSampler()
        
        print("Instantiating SamplingVQE...")
        vqe = SamplingVQE(sampler=sampler, ansatz=ansatz, optimizer=optimizer)
        
        print("Solving with MinimumEigenOptimizer...")
        min_eigen_optimizer = MinimumEigenOptimizer(vqe)
        result = min_eigen_optimizer.solve(qp)
        
        print("Optimization successful!")
        print(result)

    except Exception as e:
        print("\n!!! EXCEPTION CAUGHT !!!")
        print(f"Type: {type(e)}")
        print(f"Message: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    test_vqe()
