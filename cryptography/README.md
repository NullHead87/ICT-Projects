# Entropy of a physical random number generator

**Course:** Mathematical Foundations of Encryption Methods, JAMK, autumn 2026 · **Individual work** · **Result:** full 20 points

**[Read the report (PDF, 15 pages, in Finnish)](trng-entropy-report-fi.pdf)**

Encryption keys must be unpredictable. The report asks how physical noise could be turned into random bits, and why
bits that look evenly distributed can still be easy to guess. It contains a theoretical design for a Raspberry Pi based
generator and a Python simulation that compares seven measures on five artificial bit sequences of 10,000 bits.

## Main results

| Sequence | Share of ones | Min-entropy from frequency | Min-entropy from a predictor |
|---|:---:|:---:|:---:|
| Independent, p = 0.5 | 0.512 | 0.965 | 0.965 |
| Independent, p = 0.8 | 0.797 | 0.327 | 0.327 |
| Alternating 0101… | 0.500 | 1.000 | 0.000 |
| Markov chain, q = 0.9 | 0.503 | 0.992 | 0.150 |

Values are bits per bit.

- Measures based only on frequency do not notice dependence. The alternating sequence gets a perfect score although every bit can be predicted.
- The Markov chain looks balanced, but an attacker faces only about 0.15 bits of min-entropy per bit.
- The von Neumann corrector removes bias from an independent source but does not remove dependence.

## Limits

No physical device was built or measured, so the report does not show that any device is secure. The predictor is a
simplified version of the idea in NIST SP 800-90B, not a full assessment.
