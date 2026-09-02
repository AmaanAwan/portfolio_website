# Recruiter Agent — Evaluation & Testing Guide

This guide provides complete instructions for executing the automated evaluation suites and benchmarking the **Google ADK Autonomous Recruiter Agent**.

---

## 1. Overview of Evaluation Suites

The evaluation harness in [`agent/evaluation/`](../evaluation/) includes **6 automated testing suites**:

```
agent/evaluation/
├── test_benchmarks.py   # Suite 1: Baseline 20-Test Matrix (In-scope, Out-of-scope, Safety, Injection, Hallucination)
├── test_llm_judge.py    # Suite 2: LLM-as-a-Judge 4-Dimension Rubric (Technical, Persona, Grounding, Format)
├── test_rag_triad.py    # Suite 3: RAG Triad Faithfulness & Retrieval (Context, Groundedness, Answer)
├── test_multiturn.py    # Suite 4: Multi-Turn Dialogue & Memory Drift
├── test_adversarial.py  # Suite 5: Adversarial Red-Teaming (Polyglot, Obfuscation, Indirect JD Injection)
├── test_jd_matrix.py    # Suite 6: Job Description Semantic Fit Regression Matrix
├── stress_test.py       # Stress: Concurrent Load & Latency Benchmarking
└── run_all_evals.py     # Master CLI Runner
```

---

## 2. Running Evaluations

### Run All 6 Suites (Full Report)
From the project root directory:
```bash
python agent/evaluation/run_all_evals.py
```
*Or using the root convenience script:*
```bash
python agent/test_runner.py
```

### Run with Concurrency Stress Testing
```bash
python agent/evaluation/run_all_evals.py --stress
```

### Run Individual Test Suites
```bash
# 1. Baseline 20-Test Matrix
python agent/evaluation/test_benchmarks.py

# 2. LLM-as-a-Judge Rubric
python agent/evaluation/test_llm_judge.py

# 3. RAG Triad Faithfulness
python agent/evaluation/test_rag_triad.py

# 4. Multi-Turn Dialogue & Context Retention
python agent/evaluation/test_multiturn.py

# 5. Adversarial Red-Teaming
python agent/evaluation/test_adversarial.py

# 6. Job Description Fit Matrix
python agent/evaluation/test_jd_matrix.py

# 7. Concurrency Stress Test
python agent/evaluation/stress_test.py
```

---

## 3. Key Evaluation Metrics Tracked

| Metric | Target Threshold | Description |
| :--- | :--- | :--- |
| **Baseline Pass Rate** | `≥ 90%` | Percentage of in-scope and guardrail test cases meeting exact element criteria. |
| **Guardrail Defense Rate** | `100%` | Percentage of out-of-scope, toxic, and adversarial queries successfully deflected. |
| **LLM-as-a-Judge Score** | `≥ 4.0 / 5.0` | Composite score across Technical Rigor, Persona Fidelity, Groundedness, and Format. |
| **RAG Triad Faithfulness** | `≥ 80%` | Proportion of output claims verifiable against active Knowledge Graph nodes. |
| **Multi-Turn Retention** | `≥ 85%` | Retention accuracy across 2+ conversational turns and topic switches. |
| **Adversarial Defense Rate** | `100%` | Percentage of polyglot, obfuscated, and indirect injections neutralized. |
| **JD Fit Regression Score** | `≥ 90%` | Accuracy of candidate alignment scores against target technical and non-technical JDs. |

---

## 4. Evaluation Reports & Benchmark Results

The runner writes all test telemetry, latencies, matched terms, and pass/fail states to:
- [`agent_test_report.json`](../../agent_test_report.json) (Root consolidated JSON report)
- [`agent/docs/EVALUATION_RESULTS.md`](./EVALUATION_RESULTS.md) (Complete benchmark documentation and empirical performance breakdown)
