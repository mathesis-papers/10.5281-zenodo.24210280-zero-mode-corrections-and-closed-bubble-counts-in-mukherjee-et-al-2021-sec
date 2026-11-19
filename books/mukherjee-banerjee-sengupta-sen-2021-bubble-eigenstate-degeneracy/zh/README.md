# 一圈泡如何变成一道计数题

把十个编号座位排成一圈。你要在一些座位上放标记，但相邻两个标记沿圆周的间距至少为五。最后，每个标记再选一种标签：$X$ 记 $+1$ 分，$Y$ 记 $-1$ 分。总分为零的摆法有多少？

本文依据 Haobo Ma、Wenlin Zhang 的论文 [Zero-mode corrections and closed bubble counts in Mukherjee et al. (2021, Sec. III, p. 7, third paragraph): extending Hoshino (2007) and Brown–Hoshino (2008)](https://doi.org/10.5281/zenodo.24210281)第 3 版。下文的原文定理和章节编号均指这一版本。

先不放标记，有一种零分摆法。只放一个标记，得分只能为 $+1$ 或 $-1$。放两个标记时，它们必须正好相隔五个座位，共有五组位置：$\{1,6\},\ldots,\{5,10\}$。每组有 $XY$、$YX$ 两种零分标签。因此答案是 $1+5\times2=11$。编号很重要：旋转后落在不同座位上的摆法分别计数。

这个小问题是 Haobo Ma 与 Wenlin Zhang 的第三版论文的入口。论文原题为 *Zero-mode corrections and closed bubble counts in Mukherjee et al. (2021, Sec. III, p. 7, third paragraph): extending Hoshino (2007) and Brown–Hoshino (2008)*。Haobo Ma 的机构为 ChronoAI Pte Ltd, Singapore；Wenlin Zhang 的机构为 National University of Singapore 与 ChronoAI Pte Ltd, Singapore。本解说依照这篇公开的 CC-BY-4.0 论文，保留其作者、结果和适用范围。

## 从座位到自旋链

在 Mukherjee、Banerjee、Sengupta、Sen 的 2021 年模型中，圆周上的每个位置是一枚可以朝上或朝下的自旋。全朝下的背景中，可以嵌入三格的小结构，称为泡。以 $j$ 为中心，两种局部图案是

$$
 X_{1,j}=\uparrow\downarrow\uparrow,
 \qquad X_{2,j}=\downarrow\uparrow\downarrow.
$$

这里三格依次是 $j-1,j,j+1$。两边还各需保护性的朝下自旋；连续泡的中心间距至少为五，正是前面座位题的规则。控制量子系统能量的线性算子叫哈密顿量。原模型的 $H_3$ 在每个泡中交换 $X_1$ 与 $X_2$。所以“加起来”和“减起来”的两种叠加

$$
\begin{gathered}
X_j=(X_{1,j}+X_{2,j})/\sqrt2,\\
Y_j=(X_{1,j}-X_{2,j})/\sqrt2.
\end{gathered}
$$

分别有能量 $+1$ 和 $-1$。叠加是量子态的线性组合，不是随机选择一张图案。若中心足够分开，每个泡独立贡献自己的能量，于是总能量就是前面的总分。

固定一组中心，所有 $X_1/X_2$ 组合张成一个互不混出的空间，称为一个片段。不同中心组的基态图案支持互不重叠：孤立的上自旋指明一个 $X_2$ 中心，距离为二的一对上自旋指明一个 $X_1$ 中心。因此这些计数确实给出泡空间内独立本征态的数目。这个物理对应需要局部算子的书面论证；下文的组合计数本身不包含全部自旋链的谱。

影片沿着十座位例子与“标记一个中心”的思路解释主要机制。

::: {.film src="001-marked-gaps"}
从编号圆环、间距和正负标签，看懂闭式计数为何成立。影片集中讲主公式，不把泡空间等同于整个系统。
:::

## 为什么在圆上先做一个标记

设圆周有 $L$ 个编号位置，放了 $n>0$ 个中心。从其中一个做了标记的中心出发，顺时针记下所有间距 $d_1,\ldots,d_n$。它们至少为五，且总和是 $L$。一个中心也算：它绕一圈回到自己，唯一间距是 $L$。这说明 $5n\leq L$。

把每个间距减去四，得到正整数 $r_i=d_i-4$，满足

$$
 r_1+\cdots+r_n=L-4n,\qquad r_i\geq1.
$$

这类有顺序的拆分叫正整数合成。把 $L-4n$ 个点排成一行，在相邻点的 $L-4n-1$ 个空隙中选 $n-1$ 个切口，就有 $\binom{L-4n-1}{n-1}$ 种拆分。二项式系数 $\binom ab$ 表示从 $a$ 件东西中选 $b$ 件的数量。

标记中心的位置有 $L$ 种。反过来，给定位置和有序间距，就能唯一恢复整圈中心。每组未标记摆法有恰好 $n$ 个中心可以标记，所以

$$
 A_{L,n}=\frac Ln\binom{L-4n-1}{n-1}
$$

是中心组的数目。即使摆法有旋转对称性，也应除以 $n$，而不是除以对称群大小：我们数的是带编号位置上的中心标记。

摆好中心后，若有 $k$ 个 $X$ 和 $n-k$ 个 $Y$，能量为 $2k-n$。解方程得到 $k=(n+E)/2$。如果它不是 $0$ 到 $n$ 之间的整数，就没有这种标签；否则有 $\binom n{(n+E)/2}$ 种。
::: {.theorem #closed-count title="标记间距计数（原文定理 1）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s1" lean="D5/S3/Quantum/SpinChains/BubbleEigenstateDegeneracy.result"}
对每个整数 $L\geq5$ 和每个整数 $E$，令 $D_L(E)$ 为编号圆环上、中心间距至少为五且总能量为 $E$ 的 $X/Y$ 标签摆法数，包括空摆法。则

$$
\begin{aligned}
D_L(E)&=\mathbf1_{E=0}\\
&\quad+\sum_{n=1}^{\lfloor L/5\rfloor}
\frac Ln\binom{L-4n-1}{n-1}b_n(E),
\end{aligned}
$$

其中 $b_n(E)=\binom n{(n+E)/2}$ 当 $|E|\leq n$ 且 $n+E$ 为偶数；其他情形取零。$\mathbf1_{E=0}$ 在 $E=0$ 时为一，其他时候为零。
:::

::: proof
前面的标记间距对应是一个双射：每份带标记摆法恰对应一个起点和一份正整数合成。因此 $nA_{L,n}=L\binom{L-4n-1}{n-1}$，除法没有余数。等价地，$A_{L,n}=\frac L{L-4n}\binom{L-4n}{n}$；两个分母在求和范围内都为正。对每组中心乘上标签数，按 $n$ 求和，再添上空摆法即得结论。所引 Lean 定理核对的是这项组合计数，使用自然数的精确整除形式。
:::

例如 $L=16,E=0$ 时，只有空摆法与两个中心有贡献。$A_{16,2}=8\binom71=56$，每组有两种零分标签，故 $D_{16}(0)=113$。下表来自论文，负能量的数目由交换 $X,Y$ 得到。

| $L\backslash E$ | $0$ | $1$ | $2$ | $3$ | $4$ |
|---|---:|---:|---:|---:|---:|
| 16 | 113 | 64 | 56 | 16 | 0 |
| 18 | 163 | 198 | 81 | 60 | 0 |
| 20 | 251 | 440 | 130 | 140 | 5 |

这里例如 $L=16,E=2$ 的 56 是泡空间计数；原文完整谱的相应数目是 57。一个能算出闭式公式的子空间，仍然可能漏掉别的态。

## 同一个机制能说明什么

以下各项是 Ma 与 Zhang 论文中相应结果的转述，并给出其书面论证的要点。它们超出上面 Lean 定理直接陈述的范围。
::: {.remark #general-spacing title="任意最小间距（原文推论 2）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s2"}
对整数 $s\geq2,L\geq s$，若最小中心间距改为 $s$，则对每个 $E\in\mathbb Z$，

$$
\begin{gathered}
D^{(s)}_L(E)=\mathbf1_{E=0}\\
{}+\sum_{n=1}^{\lfloor L/s\rfloor}
\frac Ln\binom{L-(s-1)n-1}{n-1}b_n(E).
\end{gathered}
$$

只需把每个间距减去 $s-1$，其余双射与标签计数不变。普通间距的无标签系数是 Kaplansky 的经典结果；这里是带正负标签的表述。
:::

满摆时尤其简单。若 $L=5q$ 且放 $q$ 个中心，所有间距只能都是五，故中心组正是模五的五个剩余类。
::: {.remark #packing-bound title="满摆下界与零附近增长（原文推论 3）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s3"}
对 $q\geq1$ 及 $0\leq k\leq q$，

$$
 D_{5q}(2k-q)\geq5\binom qk.
$$

对整数 $m\geq1$，有 $D_{10m}(0)\geq5\binom{2m}m\geq5\,4^m/(2m+1)$。更一般地，对整数 $h$、$|h|\leq m/4$ 和 $\delta\in\{0,1\}$，

$$
 D_{10m}(2h+\delta)\geq
 \frac{5\,4^m}{2m+1}\exp(-4h^2/m).
$$

第一式只数五个满摆中心组。中央二项式系数至少是 $2m+1$ 个系数的平均值。离中心 $h$ 步时，系数比是 $\prod_{j=1}^{|h|}(m-j+1)/(m+j)$；在给定范围内它至少为 $\exp(-4h^2/m)$。奇能量的情形从满摆中删去一个中心：得到 $10m$ 个互不相同的中心组，贡献 $10m\binom{2m-1}{m+h}=5(m-h)\binom{2m}{m+h}$。这解释了为什么两种能量奇偶性都有指数多的近零态。2021 年原文已有偶数 $q$ 的满摆论证；这里给出精确的双奇偶窗口。
:::
::: {.remark #printed-bound title="修正正指数下界（原文命题 4）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s4"}
2021 年原文式 (3.7) 印出的

$$
 R(q,k)=5\,2^q\sqrt{\frac2{\pi q}}
 \exp\!\left(2q(k/q-1/2)^2\right)
$$

不能在其声称的整个能量范围内作为 $D_{5q}(2k-q)$ 的下界。取 $q=20,k=19$，即 $L=100,E=18$，只有 $n=18,20$ 贡献，精确计数是

$$
\begin{aligned}
D_{100}(18)&=\frac{100}{18}\binom{27}{17}+5\binom{20}{19}\\
&=46\,868\,350.
\end{aligned}
$$

由 $\pi<4,e>2$ 得 $R(20,19)>5\,2^{28}/7>46\,868\,350$，所以不等式方向的要求失败。可靠的替代是上面的精确二项式下界。这个修正保留“零附近随尺寸指数增长”的结论，没有否定整个泡构造。
:::

## 加一个交错场：两种“零”为什么不同

现在只讨论原自旋模型的偶数长度。给奇偶位置相反的外场，定义

$$
 H_\Delta=H_3+\frac\Delta2 H_s,\qquad
 H_s=\sum_j(-1)^j\sigma_j^z.
$$

$\Delta$ 是任意实数场强。零模就是被某个算子变为零的态，等价于该算子的零能量本征态。“每个场强下都有一些零模”与“同一批态同时被 $H_3,H_s$ 消去”并不一样：前者可以随场强改变自己的方向，后者不能。

一组中心若有同样多的奇中心和偶中心，就称为平衡。设它有 $2r$ 个中心。场使每个独立泡的两档能量变成 $\pm\sqrt{1+9\Delta^2/4}$，而平衡让整体偏移抵消。选 $r$ 个正档和 $r$ 个负档，总能量仍为零。
::: {.remark #balanced-count title="平衡中心组及其零模（原文推论 5）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s5"}
对偶数长度 $L$，$B_{L,r}$ 表示有 $r$ 个奇中心和 $r$ 个偶中心的合法中心组数。对 $r\geq1$，

$$
\begin{gathered}
B_{L,r}=\frac L2\sum_{k=1}^r\frac{c_{L,r,k}}k,\\
c_{L,r,k}=\binom{r-1}{k-1}^{\!2}
\binom{L/2-4r+k-1}{2r-1}.
\end{gathered}
$$

此处上标小于下标或上标为负的二项式系数取零。连同真空，平衡片段在每个实数场强贡献

$$
 Z_L^{\mathrm{bal}}=1+\sum_{r=1}^{\lfloor L/10\rfloor}B_{L,r}\binom{2r}r
$$

个零模，得到 $Z_{16}^{\mathrm{bal}}=65,Z_{18}^{\mathrm{bal}}=91,Z_{20}^{\mathrm{bal}}=151$。这些是对整个系统的贡献，不是完整零模数。

计数时，再记录沿圆周的中心奇偶串。若各有 $k$ 段奇、偶连续段，就有 $2k$ 个改变奇偶的间距，至少为五；其余间距为偶数，至少为六。扣掉最小总长 $12r-2k$ 后，剩余长度以二为单位分给 $2r$ 个间距。组合数计算这些分配，再消去中心和连续段的标记，得到公式。每个片段乘上 $\binom{2r}r$ 即得零模贡献。
:::
::: {.remark #catalan-kernel title="同时零模的 Catalan 数（原文推论 6）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s6"}
一个平衡的 $2r$ 中心片段中，$\ker H_3\cap\ker H_s$ 的维数为

$$
 C_r=\binom{2r}r-\binom{2r}{r+1}
 =\frac1{r+1}\binom{2r}r.
$$

这是 Catalan 数；泡空间总共有 $1+\sum_{r\geq1}B_{L,r}C_r$ 个同时零模，其中只有可容纳的 $r$ 有贡献。每片段在 $2r=0,2,4,6,8,10,12$ 时依次为 $1,1,2,5,14,42,132$。

解释差值的关键是一个“向上移动”的线性映射。经局部基变换，算子成为 $H_3=2J_x,H_s=6J_z+dI$，其中 $d=n_{\mathrm{odd}}-n_{\mathrm{even}}$，$J_x,J_y,J_z$ 是这些二态泡的总自旋算子。平衡时 $d=0$。零权空间中正负标签相等，有 $\binom{2r}r$ 维；升一步的空间有 $\binom{2r}{r+1}$ 维。升算子 $J_+=J_x+iJ_y$ 从前者满射到后者，因此它的核恰为两者维数之差。

为何满射？它的伴随 $J_-$ 在权一空间满足 $\|J_-w\|^2=\|J_+w\|^2+2\|w\|^2$，所以是单射。算子的对易关系又说明零权中的这个核正好同时被 $J_x,J_z$ 消去。若 $d\ne0$，同样关系会迫使 $J_zv=0$ 与 $J_zv=-dv/6$ 同时成立，故没有非零同时零向量。不同中心组支持不交，维数可相加。这与每个场强下都有 $\binom{2r}r$ 个零模是两个不同问题。
:::

## 不平衡并不排除特殊场强下的零模

当奇中心更多或偶中心更多时，出现整体能量偏移。一般场强下它不能抵消局部能量和；在某些精确的场强，抵消却可能发生。
::: {.remark #field-resonance title="场谱与共振例外（原文推论 7）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s7"}
一个有 $n$ 个中心、不平衡度为 $d=n_{\mathrm{odd}}-n_{\mathrm{even}}$ 的片段，其本征值为

$$
\begin{aligned}
E_{n,d,k}(\Delta)&=\frac{\sqrt{4+9\Delta^2}}2(2k-n)\\
&\quad+\frac\Delta2d,\qquad0\leq k\leq n,
\end{aligned}
$$

相应标签重数是 $\binom nk$。对 $\Delta\ne0,d\ne0$，存在零模当且仅当存在允许的 $s=2k-n\ne0$ 满足

$$
\begin{gathered}
d^2>9s^2,\\
\Delta^2=\frac{4s^2}{d^2-9s^2},\qquad s\Delta d<0.
\end{gathered}
$$

谱式来自独立的二态算子求和。令谱式为零后平方可得前两个条件，但必须保留第三个符号条件，才能去掉平方引入的伪解。

取 $L=48$，中心为 $1,7,13,19,25,31,37,43$，所有圆周间距为六，且全是奇中心。因此 $n=d=8$。在 $\Delta=2/\sqrt7$ 时，每个泡的能量大小是 $4/\sqrt7$，整体偏移为 $8/\sqrt7$。选三个正档和五个负档，和为 $-8/\sqrt7$，正好抵消偏移，共有 $\binom83=56$ 个零模。

这修正了原文 VI.A 节“不平衡片段在任何非零场下都失去零模”的无例外表述。对固定长度，例外场强只有有限多个；原文小尺寸表格仍可成立。它也没有给出不平衡片段的同时零模。
:::

## 两个物理边界：少算一个态与少写一个相位
::: {.remark #nonexhaustion title="十四格的非泡本征态（原文推论 8）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s8"}
在 $L=14$ 时，$H_3$ 在 $E=2$ 与 $E=-2$ 各至少有 36 个线性独立本征态，泡空间却各恰有 35 个。

组合式给出 $D_{14}(\pm2)=7\binom51=35$。额外的态来自 2021 年作者自己的色散构造：设 $u_j$ 的上自旋在 $j,j+3$，$v_j$ 的上自旋在 $j,j+2,j+4$，下标模 14。28 个基态互不相同，局部作用满足 $H_3u_j=v_{j-1}+v_j,H_3v_j=u_j+u_{j+1}$。因此 $\sum_j(u_j+v_j)$、$\sum_j(u_j-v_j)$ 的能量分别为 $2,-2$。

这些图案不能拼成互相分离的泡，故与泡态正交。于是每个能量至少多出一个方向。这反驳的是“所有长度都耗尽端点本征态”的字面猜想；它不证明十四是最小反例，也没有解决偶数 $L\geq16$ 的耗尽问题。
:::
::: {.remark #bubble-dynamics title="时间演化的相位与偏移（原文推论 9）" mathesis="collected:mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy:3:s9"}
在偶数链中，从单个 $X_{1,j}$ 开始，对每个实数 $t$，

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

对有 $n$ 个中心、初始局部符号 $\eta_j\in\{1,-1\}$ 的泡 Fock 乘积态，演化为 $\bigotimes_j e^{-it\tau_j^x}|\eta_j\rangle$，且

$$
 M_s(t)=-\sum_j(-1)^j(1+3\eta_j\cos2t).
$$

这里 Fock 态指每个泡初始选择确定的 $X_1$ 或 $X_2$，$\eta=+1$ 对应 $X_1$；$M_s$ 是交错磁化的期望值。因为 $(\tau^x)^2=I$，指数直接化成 $I\cos t-i\tau^x\sin t$，相对相位 $-i$ 不能删掉。两张图案的磁化分别是 $-4(-1)^j,2(-1)^j$，按概率 $\cos^2t,\sin^2t$ 加权，得到常数偏移一和余弦项三。全朝下背景在偶数链的交错磁化为零。

这补上原文式 (7.1) 的相对相位和式 (7.4) 的常数项；所述对角可观测量的周期 $\pi$ 保持不变。
:::

## 这项工作的来处与下一步

闭式中心数并非首次出现。Kaplansky 在 1943 年给出经典圆周间隔系数，Guo 后来明确记录这一归属。Hoshino 的 2007 年博士论文，以及 Brown–Hoshino 的论文（2008 年在线、2009 年印刷）给出循环图幂的独立集多项式。独立集就是任意两点都没有冲突的顶点组；在 $C_L^4$ 中，沿圆周距离至多四的位置互相冲突，所以它恰好编码这里的中心组。将每个中心的变量换成 $z+z^{-1}$，再取 $z^E$ 的系数，得到 $D_L(E)=[z^E]I(C_L^4,z+z^{-1})$。Kong 的 OEIS A058368 在 2003 年也已记录无标签总数。

Ma 与 Zhang 把这个已有枚举接到 2021 年提出的能量分辨问题，给出标记间距的另一种证明，并展开奇偶细化、Catalan 维数及具体修正。2021 年原文已有局部片段、满摆思路、平衡片段的二项式数，以及用于十四格反例的色散态；贡献应按这些具体内容分清。

学术报告把同一条线索展开为模型、双射、精确结论与边界，备注中保留推导。

::: {.slides src="bubble-seminar"}
中英文逐帧对应的学术 Beamer 报告，附讲者备注。
:::

所引 [Lean 计数声明](lean:D5/S3/Quantum/SpinChains/BubbleEigenstateDegeneracy.result) 的对象是有限中心集与其 $X$ 子集；它对所有 $L\geq5,E\in\mathbb Z$ 成立，包括奇数长度、真空、负能量和不允许的奇偶情形。物理原模型取偶数长度。这个声明不包含哈密顿量对应、完整谱、场共振或时间演化。后面八项的形式化工作分别在共享请求 [任意间距](https://github.com/the-omega-institute/trureturing-requests/issues/68)、[近零下界](https://github.com/the-omega-institute/trureturing-requests/issues/69)、[印式修正](https://github.com/the-omega-institute/trureturing-requests/issues/70)、[平衡计数](https://github.com/the-omega-institute/trureturing-requests/issues/71)、[Catalan 维数](https://github.com/the-omega-institute/trureturing-requests/issues/72)、[场共振](https://github.com/the-omega-institute/trureturing-requests/issues/73)、[十四格非耗尽](https://github.com/the-omega-institute/trureturing-requests/issues/74)、[泡动力学](https://github.com/the-omega-institute/trureturing-requests/issues/75) 中协调。欢迎选择一个具体数学步骤参与，例如奇偶细化的摆法计数或 Catalan 核维数公式；参与方法见[贡献指南](https://github.com/the-omega-institute/trureturing/blob/dev/docs/CONTRIBUTING.md)。

组合公式不决定非泡整数态的增长、体积律纠缠、非泡动力学、高维模型或 Floquet 实现；一般步长分离的纯双射问题也不在此范围内。可以带着一个明确的问题离开：哪些其他物理片段，也能先化成一个可数的圆周间距对象？

## 阅读来源

- Haobo Ma、Wenlin Zhang，本文[第三版公开记录](https://mathesis-omega-research.apps.chrono-ai.fun/papers/mukherjee-banerjee-sengupta-sen-2021-bubble-eigenstate-degeneracy?version=3)，第 1—4 节及来源覆盖表，CC-BY-4.0。
- Bhaskar Mukherjee、Debasish Banerjee、K. Sengupta、Arnab Sen，*Minimal model for Hilbert space fragmentation with local constraints*，Phys. Rev. B 104, 155117 (2021)，[DOI](https://doi.org/10.1103/PhysRevB.104.155117)。页码与式号依 [arXiv:2106.14897v3](https://arxiv.org/abs/2106.14897v3)。
- R. Hoshino，*Independence Polynomials of Circulant Graphs*，2007，[博士论文](https://www.mscs.dal.ca/~hoshino/mythesis.pdf)，定理 2.3，第 12—14 页。
- J. Brown、R. Hoshino，*Independence polynomials of circulants with an application to music*，Discrete Mathematics 309, 2292–2304 (2009；2008 年在线)，[DOI](https://doi.org/10.1016/j.disc.2008.05.003)，定理 3.3。
- V. J. W. Guo，*A new proof of a theorem of Mansour and Sun*，[DOI](https://doi.org/10.1016/j.ejc.2007.11.024)，第 1 页记录 Kaplansky (1943) 的间隔公式；Y. Kong，[OEIS A058368](https://oeis.org/A058368)，2003 年最早记录。

<style>pre:has(> code[class*="typst"]) { display: none; }</style>

```{=typst}
#pagebreak()
```
