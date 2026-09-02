"""
Google ADK Recruiter Agent Test Runner.
Executes the comprehensive evaluation suites from agent/evaluation/run_all_evals.py
"""

import os
import sys

# Ensure proper path resolution
current_dir = os.path.dirname(os.path.abspath(__file__))
parent_dir = os.path.dirname(current_dir)
for p in [current_dir, parent_dir]:
    if p not in sys.path:
        sys.path.insert(0, p)

try:
    from agent.evaluation.run_all_evals import run_all_evaluations
except ImportError:
    from evaluation.run_all_evals import run_all_evaluations

if __name__ == "__main__":
    report_output = os.path.join(parent_dir, "agent_test_report.json")
    run_all_evaluations(include_stress=False, output_file=report_output)
