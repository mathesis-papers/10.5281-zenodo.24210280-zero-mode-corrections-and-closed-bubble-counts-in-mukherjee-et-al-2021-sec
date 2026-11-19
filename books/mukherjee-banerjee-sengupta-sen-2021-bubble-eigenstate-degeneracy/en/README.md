# How a ring of bubbles becomes a counting problem

Arrange ten numbered seats in a circle. Put markers on some seats, leaving at least five steps clockwise between consecutive markers. Finally label each marker $X$, worth $+1$, or $Y$, worth $-1$. How many arrangements have total score zero?

Source paper: Haobo Ma and Wenlin Zhang, [Zero-mode corrections and closed bubble counts in Mukherjee et al. (2021, Sec. III, p. 7, third paragraph): extending Hoshino (2007) and Brown–Hoshino (2008)](https://doi.org/10.5281/zenodo.24210281), version 3. Manuscript references in this reading refer to this version.

The empty arrangement contributes one. A single marker scores either $+1$ or $-1$. Two markers must be exactly five steps apart: there are five position sets, $\{1,6\},\ldots,\{5,10\}$. Each allows two zero-score labels, $XY$ and $YX$. The answer is therefore $1+5\times2=11$. The numbers on the seats matter: rotating an arrangement to different numbered positions produces another arrangement.

This puzzle opens the version 3 paper by Haobo Ma and Wenlin Zhang, *Zero-mode corrections and closed bubble counts in Mukherjee et al. (2021, Sec. III, p. 7, third paragraph): extending Hoshino (2007) and Brown–Hoshino (2008)*. Haobo Ma is affiliated with ChronoAI Pte Ltd, Singapore; Wenlin Zhang with the National University of Singapore and ChronoAI Pte Ltd, Singapore. This explanation follows their public CC-BY-4.0 paper, preserving its authors, results and scope.

## From seats to a spin chain

In the 2021 model of Mukherjee, Banerjee, Sengupta and Sen, each position on a ring carries a spin pointing up or down. A background of down spins can contain a three-site structure called a bubble. Around centre $j$, its two local patterns are

$$
 X_{1,j}=\uparrow\downarrow\uparrow,
 \qquad X_{2,j}=\downarrow\uparrow\downarrow.
$$

The three sites are $j-1,j,j+1$. Protective down spins on either side require consecutive bubble centres to be at least five steps apart. This is exactly the spacing rule of the seat puzzle. The linear operator describing energy is called the Hamiltonian. Here $H_3$ exchanges $X_1$ and $X_2$ at each bubble. Consequently the sum and difference

$$
\begin{gathered}
X_j=(X_{1,j}+X_{2,j})/\sqrt2,\\
Y_j=(X_{1,j}-X_{2,j})/\sqrt2.
\end{gathered}
$$

have energies $+1$ and $-1$. A superposition is a linear combination of quantum states, rather than a random choice of a picture. With sufficiently separated centres, each bubble contributes its own energy independently. Total energy is the score in our puzzle.

Fixing the centres gives a space spanned by all their $X_1/X_2$ choices, preserved by the Hamiltonian: a fragment. Different centre sets have disjoint computational-basis supports. An isolated up spin identifies an $X_2$ centre; a pair of up spins two sites apart identifies an $X_1$ centre. Thus the count does describe independent eigenstates inside the bubble space. This physical identification needs an argument about the local operator; the combinatorial theorem does not describe the entire spin-chain spectrum.

The film follows the ten-seat example and the idea of marking one centre.

::: {.film src="001-marked-gaps"}
Numbered rings, gaps and positive or negative labels explain the closed count. The film focuses on the main formula and keeps the bubble space distinct from the full system.
:::

## Why mark a centre on a circle?

Suppose a ring has $L$ numbered positions and $n>0$ centres. Mark one centre and record the clockwise gaps $d_1,\ldots,d_n$ starting there. Each gap is at least five and their sum is $L$. A singleton is included: its one gap goes all the way around the ring and has length $L$. In particular, $5n\leq L$.

Subtract four from every gap. The positive integers $r_i=d_i-4$ satisfy

$$
 r_1+\cdots+r_n=L-4n,\qquad r_i\geq1.
$$

Such an ordered splitting is called a positive composition. Line up $L-4n$ dots and choose $n-1$ cuts from the $L-4n-1$ spaces between them. There are $\binom{L-4n-1}{n-1}$ choices. Here $\binom ab$ means the number of ways to select $b$ objects from $a$ objects.

The marked centre has $L$ possible positions. Conversely, a starting position and the ordered gaps uniquely reconstruct the centres. Every unmarked placement has exactly $n$ possible marked centres, giving

$$
 A_{L,n}=\frac Ln\binom{L-4n-1}{n-1}.
$$

This remains true for rotationally symmetric arrangements. We divide by the number of centres that can be marked, rather than by a symmetry group: the sites remain numbered.

After placing the centres, $k$ labels $X$ and $n-k$ labels $Y$ give energy $2k-n$. Solving for $k$ gives $(n+E)/2$. If this is not an integer between zero and $n$, no labelling works. Otherwise there are $\binom n{(n+E)/2}$ choices.
::: {.theorem #closed-count title="Marked-gap enumeration (source Theorem 1)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s1" lean="D5/S3/Quantum/SpinChains/BubbleEigenstateDegeneracy.result"}
For every integer $L\geq5$ and every integer $E$, let $D_L(E)$ count $X/Y$-labelled arrangements on the numbered ring with centre gaps at least five and total energy $E$, including the empty arrangement. Then

$$
\begin{aligned}
D_L(E)&=\mathbf1_{E=0}\\
&\quad+\sum_{n=1}^{\lfloor L/5\rfloor}
\frac Ln\binom{L-4n-1}{n-1}b_n(E),
\end{aligned}
$$

where $b_n(E)=\binom n{(n+E)/2}$ if $|E|\leq n$ and $n+E$ is even, and is zero otherwise. The indicator $\mathbf1_{E=0}$ is one at zero energy and zero elsewhere.
:::

::: proof
The marked-gap correspondence is a bijection: every marked placement gives exactly one starting position and one positive composition, and conversely. Hence $nA_{L,n}=L\binom{L-4n-1}{n-1}$, so division is exact. Equivalently, $A_{L,n}=\frac L{L-4n}\binom{L-4n}{n}$; both denominators are positive in the summation range. Multiply each placement count by its label count, sum over $n$, and add the empty arrangement. The cited Lean theorem checks this combinatorial enumeration using the exact natural-number quotient.
:::

For example, at $L=16,E=0$, only the empty arrangement and two-centre sets contribute. Since $A_{16,2}=8\binom71=56$ and each set has two zero-score labellings, $D_{16}(0)=113$. The following table is from the paper. Interchanging $X$ and $Y$ gives the negative-energy counts.

| $L\backslash E$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---:|---:|---:|---:|---:|
| 16 | 113 | 64 | 56 | 16 | 0 |
| 18 | 163 | 198 | 81 | 60 | 0 |
| 20 | 251 | 440 | 130 | 140 | 5 |

For instance, 56 at $L=16,E=2$ counts the bubble space; the original paper's full-spectrum count is 57. Having a closed formula for a subspace can still leave other states uncounted.

## What else does the mechanism explain?

The following remarks state the corresponding results of Ma and Zhang's paper and explain their written arguments. They go beyond the statement of the Lean theorem above.
::: {.remark #general-spacing title="Arbitrary minimum gap (source Corollary 2)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s2"}
For integers $s\geq2,L\geq s$, replacing the minimum gap by $s$ gives, for every $E\in\mathbb Z$,

$$
\begin{gathered}
D^{(s)}_L(E)=\mathbf1_{E=0}\\
{}+\sum_{n=1}^{\lfloor L/s\rfloor}
\frac Ln\binom{L-(s-1)n-1}{n-1}b_n(E).
\end{gathered}
$$

Subtract $s-1$ from each gap; the remaining bijection and label count are unchanged. The unlabelled ordinary-spacing coefficient is Kaplansky's classical result; this is its version with positive and negative labels.
:::

Full packing is particularly simple. If $L=5q$ and there are $q$ centres, every gap must equal five. The centre sets are precisely the five residue classes modulo five.
::: {.remark #packing-bound title="Full packing and growth near zero (source Corollary 3)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s3"}
For $q\geq1$ and $0\leq k\leq q$,

$$
 D_{5q}(2k-q)\geq5\binom qk.
$$

For integers $m\geq1$, $D_{10m}(0)\geq5\binom{2m}m\geq5\,4^m/(2m+1)$. More generally, for integer $h$ with $|h|\leq m/4$ and $\delta\in\{0,1\}$,

$$
 D_{10m}(2h+\delta)\geq
 \frac{5\,4^m}{2m+1}\exp(-4h^2/m).
$$

The first inequality counts only the five full packings. The central binomial coefficient is at least the average of the $2m+1$ coefficients, whose sum is $4^m$. The ratio at distance $|h|$ from the centre is $\prod_{j=1}^{|h|}(m-j+1)/(m+j)$, at least $\exp(-4h^2/m)$ in the stated window. For odd energy, deleting one centre from a full packing gives $10m$ distinct centre sets, contributing $10m\binom{2m-1}{m+h}=5(m-h)\binom{2m}{m+h}$. This explains exponential growth near zero for both energy parities. The 2021 paper already gives the full-packing argument for even $q$; this result makes the two-parity window precise.
:::
::: {.remark #printed-bound title="Correcting the positive-exponent bound (source Proposition 4)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s4"}
The expression printed in the 2021 source's Eq. (3.7),

$$
 R(q,k)=5\,2^q\sqrt{\frac2{\pi q}}
 \exp\!\left(2q(k/q-1/2)^2\right),
$$

is not a lower bound for $D_{5q}(2k-q)$ throughout its claimed energy range. Take $q=20,k=19$, so $L=100,E=18$. Only $n=18,20$ contribute, giving exactly

$$
\begin{aligned}
D_{100}(18)&=\frac{100}{18}\binom{27}{17}+5\binom{20}{19}\\
&=46\,868\,350.
\end{aligned}
$$

Since $\pi<4$ and $e>2$, $R(20,19)>5\,2^{28}/7>46\,868\,350$, contradicting the lower-bound requirement. The exact binomial bound above is a valid replacement. This correction retains the conclusion of exponential growth near zero; it does not invalidate the bubble construction.
:::

## A staggered field: two meanings of zero

Now restrict to the even chain lengths of the physical model. Apply opposite fields on odd and even sites, and write

$$
 H_\Delta=H_3+\frac\Delta2 H_s,\qquad
 H_s=\sum_j(-1)^j\sigma_j^z.
$$

The field strength $\Delta$ is any real number. A zero mode is a state sent to zero by an operator: an eigenstate with energy zero. Having some zero modes at every field strength differs from having the same states annihilated separately by $H_3$ and $H_s$. The former states may change direction as the field changes; the latter must work for both operators at once.

A centre set is balanced when it has equally many odd and even centres. Suppose it has $2r$ centres. The field changes each independent bubble's two energies to $\pm\sqrt{1+9\Delta^2/4}$, while balance cancels the overall shift. Choosing $r$ positive and $r$ negative energies still gives zero.
::: {.remark #balanced-count title="Balanced placements and their zero modes (source Corollary 5)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s5"}
For even $L$, let $B_{L,r}$ count admissible centre sets with $r$ odd and $r$ even centres. For $r\geq1$,

$$
\begin{gathered}
B_{L,r}=\frac L2\sum_{k=1}^r\frac{c_{L,r,k}}k,\\
c_{L,r,k}=\binom{r-1}{k-1}^{\!2}
\binom{L/2-4r+k-1}{2r-1}.
\end{gathered}
$$

A binomial coefficient is zero if its upper index is negative or smaller than its lower index. Including the vacuum, balanced fragments contribute

$$
 Z_L^{\mathrm{bal}}=1+\sum_{r=1}^{\lfloor L/10\rfloor}B_{L,r}\binom{2r}r
$$

zero modes at every real field strength. In particular, $Z_{16}^{\mathrm{bal}}=65,Z_{18}^{\mathrm{bal}}=91,Z_{20}^{\mathrm{bal}}=151$. These are contributions to the full system, rather than its complete zero-mode count.

To count placements, also record the cyclic word of centre parities. If there are $k$ runs of each parity, the $2k$ parity-changing gaps are odd and at least five; the remaining gaps are even and at least six. Remove their minimum total length $12r-2k$, then distribute the remaining length in pairs among $2r$ gaps. Counting these distributions and removing the centre and run marks gives the formula. Multiplication by $\binom{2r}r$ gives the zero-mode contribution.
:::
::: {.remark #catalan-kernel title="Catalan simultaneous kernels (source Corollary 6)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s6"}
In a balanced fragment with $2r$ centres, the dimension of $\ker H_3\cap\ker H_s$ is

$$
 C_r=\binom{2r}r-\binom{2r}{r+1}
 =\frac1{r+1}\binom{2r}r.
$$

This is the Catalan number. The bubble space therefore has exactly $1+\sum_{r\geq1}B_{L,r}C_r$ simultaneous zero modes; only feasible $r$ contribute. The per-fragment values at $2r=0,2,4,6,8,10,12$ are $1,1,2,5,14,42,132$.

The difference counts the kernel of a linear map that moves one step upwards. A local change of basis gives $H_3=2J_x,H_s=6J_z+dI$, where $d=n_{\mathrm{odd}}-n_{\mathrm{even}}$ and $J_x,J_y,J_z$ are total-spin operators of the two-state bubbles. Balance means $d=0$. The weight-zero space has equally many positive and negative labels and dimension $\binom{2r}r$; the weight-one space has dimension $\binom{2r}{r+1}$. The raising operator $J_+=J_x+iJ_y$ maps the former onto the latter, so its kernel has their dimension difference.

Why is it onto? Its adjoint $J_-$ satisfies $\|J_-w\|^2=\|J_+w\|^2+2\|w\|^2$ on weight one, making that adjoint injective. The commutator relations identify this kernel on weight zero with the simultaneous kernel of $J_x,J_z$. When $d\ne0$, the same relations would force both $J_zv=0$ and $J_zv=-dv/6$, ruling out nonzero simultaneous zero vectors. Different placements have disjoint supports, so dimensions add. This is a different question from the $\binom{2r}r$ zero modes present at each field strength.
:::

## Imbalance still permits special-field zero modes

More odd centres than even centres, or vice versa, produces an overall energy shift. At a typical field strength, it cannot cancel the sum of local energies. At certain exact field strengths, cancellation is possible.
::: {.remark #field-resonance title="Field spectrum and resonant exceptions (source Corollary 7)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s7"}
A fragment with $n$ centres and imbalance $d=n_{\mathrm{odd}}-n_{\mathrm{even}}$ has eigenvalues

$$
\begin{aligned}
E_{n,d,k}(\Delta)&=\frac{\sqrt{4+9\Delta^2}}2(2k-n)\\
&\quad+\frac\Delta2d,\qquad0\leq k\leq n,
\end{aligned}
$$

with label multiplicities $\binom nk$. For $\Delta\ne0,d\ne0$, there is a zero mode precisely when some allowed $s=2k-n\ne0$ satisfies

$$
\begin{gathered}
d^2>9s^2,\\
\Delta^2=\frac{4s^2}{d^2-9s^2},\qquad s\Delta d<0.
\end{gathered}
$$

The spectrum comes from summing independent two-state operators. Set the energy to zero and square to obtain the first two conditions; retain the sign condition to remove the extraneous solutions introduced by squaring.

Take $L=48$ and centres $1,7,13,19,25,31,37,43$. Every cyclic gap is six and every centre is odd, so $n=d=8$. At $\Delta=2/\sqrt7$, the local energy magnitude is $4/\sqrt7$ and the scalar shift is $8/\sqrt7$. Three positive and five negative local choices sum to $-8/\sqrt7$, cancelling the shift. There are $\binom83=56$ such zero modes.

This corrects the unrestricted statement in the source's Section VI.A that imbalanced fragments lose their zero modes at any nonzero field. At fixed length only finitely many field strengths are exceptional; its small-chain tables remain compatible. This example does not produce simultaneous zero modes in an imbalanced fragment.
:::

## Two physical boundaries: an extra state and a missing phase
::: {.remark #nonexhaustion title="Non-bubble states on fourteen sites (source Corollary 8)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s8"}
At $L=14$, $H_3$ has at least 36 independent eigenstates at each of $E=2$ and $E=-2$, whereas the bubble space has exactly 35 at each energy.

The count gives $D_{14}(\pm2)=7\binom51=35$. The additional states use the 2021 authors' own dispersive construction. Let $u_j$ have up spins at $j,j+3$ and $v_j$ at $j,j+2,j+4$, with indices modulo 14. The 28 basis states are distinct, and the local action gives $H_3u_j=v_{j-1}+v_j,H_3v_j=u_j+u_{j+1}$. Thus $\sum_j(u_j+v_j)$ and $\sum_j(u_j-v_j)$ have energies $2,-2$ respectively.

These patterns cannot be assembled from separated bubbles, so the states are orthogonal to every bubble state. Each energy gains at least one independent direction. This refutes the literal conjecture of endpoint exhaustion at all lengths; it neither proves that fourteen is the smallest counterexample nor decides exhaustion for even $L\geq16$.
:::
::: {.remark #bubble-dynamics title="Evolution phase and magnetization offset (source Corollary 9)" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s9"}
Starting from a single $X_{1,j}$ in an even chain, for every real $t$,

$$
\begin{gathered}
\begin{aligned}
e^{-itH_3}|X_{1,j}\rangle
&=\cos t\,|X_{1,j}\rangle\\
&\quad-i\sin t\,|X_{2,j}\rangle,
\end{aligned}\\
M_s(t)=(-1)^{j+1}(1+3\cos2t).
\end{gathered}
$$

For a bubble Fock product state with $n$ centres and initial signs $\eta_j\in\{1,-1\}$, evolution is $\bigotimes_j e^{-it\tau_j^x}|\eta_j\rangle$ and

$$
 M_s(t)=-\sum_j(-1)^j(1+3\eta_j\cos2t).
$$

Here a Fock state initially chooses a definite $X_1$ or $X_2$ at each bubble, with $\eta=+1$ for $X_1$, and $M_s$ is the expectation of staggered magnetization. Since $(\tau^x)^2=I$, the exponential is $I\cos t-i\tau^x\sin t$; its relative phase $-i$ is essential. The two patterns have magnetizations $-4(-1)^j$ and $2(-1)^j$. Weighting them by $\cos^2t,\sin^2t$ produces the constant offset one and the cosine coefficient three. The all-down background has zero staggered magnetization on an even chain.

This restores the relative phase in the source's Eq. (7.1) and the constant term in Eq. (7.4). The period $\pi$ of the stated diagonal observables is unchanged.
:::

## Where the result comes from, and where to go next

The placement formula has an earlier history. Kaplansky gave the classical circular-spacing coefficient in 1943, as explicitly credited by Guo. Hoshino's 2007 thesis and the paper of Brown–Hoshino, online in 2008 and printed in 2009, give the independence polynomial of a cycle power. An independent set is a set of vertices with no conflicting pair. In $C_L^4$, positions at circular distance at most four conflict, so its independent sets encode precisely our centre placements. Replace the variable for one centre by $z+z^{-1}$ and extract the coefficient of $z^E$: this gives $D_L(E)=[z^E]I(C_L^4,z+z^{-1})$. Kong's OEIS A058368 already records the unlabelled total in 2003.

Ma and Zhang connect this established enumeration to the energy-resolved question posed in 2021, supply another proof through marked gaps, and develop the parity refinement, Catalan dimensions and explicit corrections. The 2021 source already contains the local fragments, full-packing idea, balanced-fragment binomial count and dispersive states used at fourteen sites. Attribution belongs to these individual mathematical contributions.

The academic presentation develops the same route through the model, bijection, exact conclusions and limits, retaining derivations in its speaker notes.

::: {.slides src="bubble-seminar"}
Aligned Chinese and English academic Beamer editions with speaker notes.
:::

The cited [Lean counting declaration](lean:D5/S3/Quantum/SpinChains/BubbleEigenstateDegeneracy.result) concerns finite centre sets and their $X$ subsets. It covers all $L\geq5,E\in\mathbb Z$, including odd lengths, the vacuum, negative energies and forbidden parity cases. The physical source uses even lengths. That declaration does not assert the Hamiltonian identification, full spectrum, field resonance or time evolution. Formalization of the eight further results is coordinated through the shared requests for [arbitrary gaps](https://github.com/the-omega-institute/trureturing-requests/issues/68), [near-zero bounds](https://github.com/the-omega-institute/trureturing-requests/issues/69), [printed-bound correction](https://github.com/the-omega-institute/trureturing-requests/issues/70), [balanced counts](https://github.com/the-omega-institute/trureturing-requests/issues/71), [Catalan dimensions](https://github.com/the-omega-institute/trureturing-requests/issues/72), [field resonance](https://github.com/the-omega-institute/trureturing-requests/issues/73), [fourteen-site nonexhaustion](https://github.com/the-omega-institute/trureturing-requests/issues/74) and [bubble dynamics](https://github.com/the-omega-institute/trureturing-requests/issues/75). To contribute, choose a specific mathematical step—for example, the parity-refined placement count or the Catalan kernel formula—and follow the [contribution guide](https://github.com/the-omega-institute/trureturing/blob/dev/docs/CONTRIBUTING.md).

The counting formula does not decide the growth of non-bubble integer-energy states, volume-law entanglement, non-bubble dynamics, higher-dimensional models or Floquet realizations. A purely bijective solution for general-step separation is outside its scope too. A useful question to carry forward is: which other physical fragments can first be turned into a countable circular-gap object?

## Reading sources

- Haobo Ma and Wenlin Zhang, this paper's [public version 3 record](https://mathesis-omega-research.apps.chrono-ai.fun/papers/mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy?version=3), Sections 1–4 and the source-coverage table, CC-BY-4.0.
- Bhaskar Mukherjee, Debasish Banerjee, K. Sengupta and Arnab Sen, *Minimal model for Hilbert space fragmentation with local constraints*, Phys. Rev. B 104, 155117 (2021), [DOI](https://doi.org/10.1103/PhysRevB.104.155117). Page and equation references follow [arXiv:2106.14897v3](https://arxiv.org/abs/2106.14897v3).
- R. Hoshino, *Independence Polynomials of Circulant Graphs*, 2007, [thesis](https://www.mscs.dal.ca/~hoshino/mythesis.pdf), Theorem 2.3, pp. 12–14.
- J. Brown and R. Hoshino, *Independence polynomials of circulants with an application to music*, Discrete Mathematics 309, 2292–2304 (2009; online 2008), [DOI](https://doi.org/10.1016/j.disc.2008.05.003), Theorem 3.3.
- V. J. W. Guo, *A new proof of a theorem of Mansour and Sun*, [DOI](https://doi.org/10.1016/j.ejc.2007.11.024), p. 1 credits Kaplansky (1943); Y. Kong, [OEIS A058368](https://oeis.org/A058368), first recorded in 2003.
