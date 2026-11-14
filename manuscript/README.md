# Zero-mode corrections and closed bubble counts

Mukherjee et al. (2021, Sec. III, p. 7, third paragraph) ask for a closed bubble-state degeneracy. This note specializes the cycle-power independence polynomial of Hoshino (2007) and Brown–Hoshino (available online 2008; journal 2009), gives a marked-gap proof, and develops parity and zero-mode consequences.

Haobo Ma (ChronoAI Pte Ltd, Singapore), then Wenlin Zhang (National University of Singapore; ChronoAI Pte Ltd, Singapore). November 4, 2026. CC BY 4.0: https://creativecommons.org/licenses/by/4.0/.

## Build and exact checks

Build with Tectonic 0.17.0 and Python 3:

```sh
tectonic --untrusted note.tex
python3 verify.py --output verification.json
```

Alternatively, run `pdflatex -interaction=nonstopmode -halt-on-error note.tex` twice. The bibliography is embedded; BibTeX and external figures are unnecessary. Both checker modules use only the Python 3 standard library. All checks use integer or rational arithmetic.

## Mathematical coverage

- Theorem 1 counts labelled bubble eigenstates at every integer energy for cycle length L >= 5. It is the coefficient of z^E in I(C_L^4,z+z^(-1)), an established enumerator with an alternative gap proof here.
- Corollaries give the arbitrary-gap extension, full-packing and two-parity near-zero bounds, balanced spatial placement counts and Catalan simultaneous-zero-mode dimensions. The balanced counts reproduce source Table II (65, 91, 151), and the Catalan formula reproduces Table III.
- The complete independent-fragment spectrum identifies all imbalanced-field resonances. An L=48 fragment has 56 zero modes at Delta=2/sqrt(7), contrary to the unrestricted disappearance assertion in Sec. VI.A, p. 11.
- At L=14 the source's own Sec. IV dispersive states add eigenvectors at E=+/-2 outside the 35-dimensional bubble eigenspaces, disproving the literal all-length exhaustion conjecture. Exhaustion for even L >= 16 remains open here.
- The exact count D_100(18)=46868350 corrects arXiv v3 Eq. (3.7). The single-bubble evolution and staggered magnetization correct Eqs. (7.1), (7.4).

## Declaration and finite-check scopes

`BubbleEigenstateDegeneracy.result` states the exact labelled-centre count, including the vacuum, for L >= 5 and integer E:

https://github.com/the-omega-institute/trureturing/blob/f7ba557ae2a5d2c3a3a519e0713d65ac86af2973/D5/S3/Quantum/SpinChains/BubbleEigenstateDegeneracy.lean

`MiuraRunCompositions.positive_lengths_card` states the positive-composition cardinality binomial(N-1,r-1) for 1 <= r <= N:

https://github.com/the-omega-institute/trureturing/blob/f7ba557ae2a5d2c3a3a519e0713d65ac86af2973/D5/S3/Combinatorics/Geometry/MiuraRunCompositions.lean

The spin-chain interpretation, parity refinements, Catalan dimensions, resonance criterion and corrections have written proofs in the note. The two declarations concern their stated combinatorial objects, not spectral exhaustion or the added corollaries.

`verify.py` enumerates every centre mask and admissible labelling for lengths 5–22; compares the weighted recurrence through length 300; checks all 13 source Table I entries, full-packing bounds through length 300, two-parity coefficient bounds for L=10m with 1 <= m <= 30, and the exact Eq. (3.7) counterexample. `verify_siblings.py` enumerates balanced placements for even lengths 6–24; computes exact raising-map ranks for n=2,4,6,8; checks the 28-state L=14 non-bubble support; and verifies all 256 physical basis states and 2048 Hamiltonian transitions of the L=48 fragment. `verification.json` contains the deterministic combined output. These finite checks supplement the all-length written proofs.

## Scientific references

1. Mukherjee, Banerjee, Sengupta and Sen, *Minimal model for Hilbert space fragmentation with local constraints*, Phys. Rev. B 104,155117 (2021), DOI 10.1103/PhysRevB.104.155117. All posing locators and corrections refer specifically to https://arxiv.org/abs/2106.14897v3 (11 October 2021).
2. Guo, *A new proof of a theorem of Mansour and Sun*, Eur. J. Combin. 29,1582–1584 (2008), DOI 10.1016/j.ejc.2007.11.024; https://arxiv.org/abs/0711.2769v1, p. 1, recording Kaplansky's 1943 circular-spacing formula.
3. Hoshino, *Independence Polynomials of Circulant Graphs*, Ph.D. thesis, dated 15 October 2007, Sec. 2.1, Theorem 2.3, pp. 12–14: https://www.mscs.dal.ca/~hoshino/mythesis.pdf.
4. Brown and Hoshino, *Independence polynomials of circulants with an application to music*, Discrete Math. 309,2292–2304 (2009), available online 11 September 2008, DOI 10.1016/j.disc.2008.05.003, Theorem 3.3 p. 2295 and proof pp. 2296–2297: https://www.khoury.northeastern.edu/home/rhoshino/papers/gt5.pdf.
5. Kong, OEIS A058368: https://oeis.org/A058368. Its uncoloured placement sum and recurrence appear in recorded revision 1 (16 May 2003): https://oeis.org/history?seq=A058368&start=10.
