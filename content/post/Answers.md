---
title: 数理逻辑项目习题答案
description: 答案
math: true

categories:
  - 逻辑学

tags:
  - 逻辑学
  - 数理逻辑
  - 基础知识
  - 预备知识

date: 2026-10-01
lastmod: 2026-10-01
---

# 第一章

**习题 1.2.1** 用归谬法证明“存在无穷多个素数”（欧几里得定理 Euclid's theorem）    
**预备事实**　本题会用到一些初等算术性质。它们的内容都符合我们对整数及其运算的直观认识，因此在本题中暂时作为已知事实使用；不过，这些性质的严格证明需要建立自然数及其运算体系，我们将在后续章节中详细讨论。
1. **正整数与整数的乘法性质：** 设 $a$ 为正整数， $b$ 为整数。若 $b\leq 0$，则 $ab\leq 0$；若 $b\geq 1$，则 $ab\geq a$。
2. **整数对乘法的[封闭性](https://zh.wikipedia.org/wiki/%E9%97%AD%E5%8C%85_(%E6%95%B0%E5%AD%A6))：** 任意两个整数的积仍然是整数。（换言之，整数集合[^1]在乘法运算下是封闭的，未来我们会讲解并证明这一点。）
3. **整数对加法的封闭性：** 任意两个整数的和仍然是整数。（换言之，整数集合在加法运算下是封闭的，未来我们会讲解并证明这一点。）
4. **整数对减法的封闭性：** 任意两个整数的差仍然是整数。（换言之，整数集合在减法运算下是封闭的，未来我们会讲解并证明这一点。）
5. **正整数乘法的保序性：** 若 $a≥b＞0$，且 $c＞0$，则 $ac≥bc$。（未来我们会讲解并证明这一点。）
6. **正整数幂的基本性质：** 对任意正整数 $n$，都有 $2^n>1$。
7. **正整数的序性质：** 若 $a$ 是正整数且 $a\neq 1$，则 $a>1$。
8. **正整数乘法的严格不等式：** 若 $a,b$ 都是正整数，且 $b>1$，则 $ab>a$。



**证明**    
要证明「存在无穷多个素数」，我们不妨假设其否定，即只有有限多个素数 $p_1,p_2,\ldots,p_n$。     
考虑数 $N=p_1p_2\cdots p_n+1$（由于 $1$ 和各个 $p_j$ 均为正整数，根据整数对乘法和加法的封闭性， $N$ 也是正整数）。由于 $2$ 是素数，因此原列表至少包含一个素数，也就是 $2$；又因为列表中的每个素数都是大于 $1$ 的正整数，所以每个 $p_i≥2$。由正整数乘法的保序性，有限次应用可得 $p_1p_2\cdots p_n≥2^n＞1$，
从而 $N＞1$。  

对于任意一个 $p_i$，设 $k$ 为乘积 $p_1p_2\cdots p_n$ 中除 $p_i$ 外其余因子的乘积。由于各个 $p_j$ 均为正整数，因此 $k$ 也是正整数（正整数对乘法的封闭性），并且 $p_1p_2\cdots p_n=p_i k$。    
假设 $p_i$ 也是 $N$ 的因数，则存在一个正整数 $m$，使得 $N=p_i m$。由 $N=p_1p_2\cdots p_n+1$，可得 $1=N-p_1p_2\cdots p_n=p_i(m-k)$。      

由于 $p_i$ 是素数，所以 $p_i>1$。由于 $m$ 和 $k$ 都是整数，因此根据整数对减法的封闭性可知它们的差 $m-k$ 也是整数。而 $m-k$ 是整数，根据本题的预备事实则有：    
- 若 $m-k\leq 0$，则 $p_i(m-k)\leq 0$；
- 若 $m-k\geq 1$，则 $p_i(m-k)\geq p_i>1$。

这两种情况下都有 $p_i(m-k)\neq 1$。因此， $p_i(m-k)$ 不可能等于 $1$，这与前面的等式矛盾。    

所以， $p_i$ 不是 $N$ 的因数。为了简化后续表述，我们将「 $a$ 是 $b$ 的因数」记作 $a\mid b$，读作「 $a$ 整除 $b$ 」。由于 $p_i$ 是任意选取的，因此 $N$ 不被 $p_1,p_2,\ldots,p_n$ 中的任何一个整除。    

若 $N$ 为素数，那么 $N$ 就是一个不在原列表中的新素数，与「只有有限多个素数」的假设矛盾。    

若 $N$ 为合数，根据合数的定义，存在一个正整数 $a$，使得 $a$ 是 $N$ 的正因数，且 $a\neq 1$、 $a\neq N$。用刚才引入的符号表示，即 $a\mid N$，且 $a\neq 1$、 $a\neq N$。根据因数的定义，存在一个正整数 $b$，使得 $N=ab$。由于 $a$ 是正整数且 $a\neq 1$，所以 $a>1$[^1]；又因为 $a\neq N$，结合 $N=ab$ 可知 $b\neq 1$。由于 $b$ 是正整数，因此 $b>1$。于是 $N=ab$ 且 $b>1$，从而 $a ＜ N$。所以， $N$ 存在一个大于 $1$ 且小于 $N$ 的正因数。    

由于 $N$ 存在大于 $1$ 且小于 $N$ 的正因数，而这样的正因数只有有限个，因此可以在其中取最小者（这里其实用到了[良序原则](https://zh.wikipedia.org/wiki/%E8%89%AF%E5%BA%8F%E5%AE%9A%E7%90%86)，未来我们会详细阐释其缘由），记为 $q$。于是 $q\mid N$，且 $q>1$。

若 $q$ 不是素数，则根据素数的定义， $q$ 存在一个既不等于 $1$、也不等于 $q$ 的正因数 $d$。即 $d\mid q$，且 $1＜d＜q$。    


由于 $q\mid N$，存在正整数 $m$，使得 $N=qm$；又由于 $d\mid q$，存在正整数 $k$，使得 $q=dk$。于是 $N=qm=(dk)m=d(km)$。由于 $km$ 是正整数，所以 $d\mid N$。这说明 $N$ 存在一个大于 $1$ 且小于 $q$ 的正因数，与 $q$ 是 $N$ 的最小大于 $1$ 的正因数矛盾。因此， $q$ 是素数。    

另一方面，前面已经证明， $N$ 不被原列表中的任何一个素数整除。由于 $q\mid N$，所以 $q$ 不可能等于 $p_1,p_2,\ldots,p_n$ 中的任何一个。因此， $q$ 是一个不在原列表中的素数，与「只有有限多个素数」的假设矛盾。

综上，无论哪种情况，都与“素数有限”这一假设矛盾。因此，原命题成立，即存在无穷多个素数。     
 ∎    

**习题 1.2.2** 用反证法证明“ $\sqrt{2}$​ 是无理数”    
**预备事实**　在本题中，我们暂时将以下初等数论事实作为已知事实使用：    
1. **互质表示：** 任意有理数都可以表示为两个互质整数之比。对于正有理数，可以表示为两个互质的正整数之比。
2. **平方的奇偶性：** 若一个整数的平方是偶数，则该整数也是偶数。同样地，若一个整数是奇数，则它的平方也是奇数。    
**证明**  
假设 $\sqrt{2}$​ 是有理数。  
则存在两个互质的正整数 $p, q$，使得 $\sqrt{2} = \frac{p}{q}$ ，    
两边平方得 $2 = \frac{p^2}{q^2}， \quad \text{即} \quad p^2 = 2q^2$,    
由此可见， $p^2$ 是 $2$ 的倍数，因此 $p^2$ 为偶数。   
而平方是偶数仅当其底数也是偶数，因此 p 必为偶数。    
设 $p=2s$，其中 $s$ 为整数。    
代入上式得： $(2s)^2 = 2q^2， \quad 即 \quad 4s^2 = 2q^2， \quad 从而 \quad q^2 = 2s^2$，    
因此 $q^2$ 也是偶数，进而 $q$ 亦为偶数。  
于是 $p,q$ 均为偶数，这与假设“ $p,q$ 互质”相矛盾。    
由此，原假设不成立，故 $\sqrt{2}$​ 不是有理数。  
证毕。     
 ∎    
💡注意，许多命题的证明方法[并非唯一](https://arxiv.org/html/2410.14434v1#bib.bibx11)，本项目的所有答案都仅供读者参考。对于**习题 1.2.2**，纽约城的逻辑学家特南鲍姆（S. Tennenbaum）在上世纪五十年代就给出过一个[更具几何意味的证明](https://web.williams.edu/Mathematics/sjmiller/public_html/math/papers/Irrationality6_NJMathCamp2024v120.pdf)。

**习题 1.2.3** 证明“一个整数能被 6 整除，当且仅当它能被 2 和 3 同时整除。”    
**证明**    
即要证明： $6\mid n\Leftrightarrow(2\mid n)\land(3\mid n)。$我们分别证明这两个方向：    

（→）若 $6\mid n$，则 $2\mid n$ 且 $3\mid n$。    

因为 $6=2\times3$，若 $6\mid n$，则存在整数 $k$，使得 $n=6k=(2\times3)k=2(3k)$。
由于 $3k$ 是整数，因此 $n$ 能被 $2$ 整除。    
同理， $n=3(2k)$，由于 $2k$ 是整数，因此 $n$ 也能被 $3$ 整除。    
所以 $2\mid n$ 且 $3\mid n$。    

（←）若 $2\mid n$ 且 $3\mid n$，则 $6\mid n$。    

若 $2\mid n$，则存在整数 $a$，使得 $n=2a$；又因 $3\mid n$，存在整数 $b$，使得 $n=3b$。    
于是 $2a=3b$。    

因此，

$$
\begin{aligned}
a&=3a-2a\\
 &=3a-3b\\
 &=3(a-b)，
\end{aligned}
$$

并且

$$
\begin{aligned}
b&=3b-2b\\
 &=2a-2b\\
 &=2(a-b)。
\end{aligned}
$$

令 $k=a-b$。由于 $a$、$b$ 均为整数，整数在减法下封闭，因此 $k$ 也是整数。

于是 $a=3k$，代回 $n=2a$，得到

$$
n=2(3k)=6k。
$$

因此 $6\mid n$。

综上，我们分别证明了 $6\mid n\Rightarrow(2\mid n\land3\mid n)$，以及 $(2\mid n\land3\mid n)\Rightarrow6\mid n$。所以 $6\mid n\Leftrightarrow(2\mid n)\land(3\mid n)$。         
 ∎

**习题 1.2.4** 用构造性证明法证明“存在不是质数的自然数”    
**证明** 
显然，证明“存在不是质数的自然数”等同于反驳“所有自然数都是质数”，而“所有自然数都是质数”可以形式化为：    $\forall n\in\mathbb N,\ \text{Prime}(n)$    
不妨构造反例： 取 $x=4$。    
验证 $x=4$ 不是质数：      
质数（素数）的标准定义是：大于 $1$ 且只以 $1$ 和自身为正因数的整数。      
对 $4$ 而言：    

1. $4>1$（满足“大于 1”的必要条件）；    
2. $4=2×2$，其中 $2≠1$ 且 $2≠4$。也就是说，除了 $1$ 和 $4$ 之外， $4$ 还有正因数 $2$。    
   因此， $4$ 不是质数（它是合数）。记号上可写作：     $\neg \text{Prime}(4)$。    
   结论：    
   由于 $\forall n\,\text{Prime}(n)$ 的否定等价于 $\exists n\,\neg\text{Prime}(n)$，而我们已构造出满足 $\neg\text{Prime}(4)$ 的具体数 $4$，故原命题为假。      
   换句话说，一个具体反例就足以推翻一个“对所有……”的断言。      
   ■

📘**注记**

- 自然数取法（{1,2,3,…} 或 {0,1,2,… }）不影响上述结论；在任何常见约定下，4 都不是质数。
- 若担心“[1 是否为质数](https://zh.wikipedia.org/zh-hans/%E8%B4%A8%E6%95%B0)”的历史习惯差异，选用  x=4 作反例可避免歧义。

**习题 1.2.5** A、B 两人进行这样一个数学游戏：在黑板上轮流写下 1 到 2000 中的任意一个整数（含边界， A 先写），但不能写下任何黑板上已存在的数的因子。当一方不能写出数字时该方则输。问：谁有必胜策略？如何用非构造性证明法证明？    
**证明**    

我们不直接写出具体的必胜策略，而是通过构造一个简化游戏，证明 A 必有必胜策略。

首先注意，任何已经写在黑板上的数字都不能再次写入，因为一个数是它自身的因子。此外，只要黑板上已经写下一个正整数，1 就不能再写入，因为 1 是任何正整数的因子。

定义简化游戏 $G'$：游戏规则与原游戏相同，但允许写下的数字限定在 2 到 2000 之间。简化游戏的先手记为 $A'$，后手记为 $B'$。

我们先说明两个游戏之间的关系。

若原游戏的先手 A 首先写下 1，则此时黑板上已有数字集合 $\lbrace 1\rbrace$。由于 1 的正因子只有 1 自身，接下来允许写下的数字仍然是 $\lbrace 2,3,\ldots,2000\rbrace$。

此后，若原游戏黑板上已有数字集合为 $S\cup\lbrace 1\rbrace$，其中 $S\subseteq\lbrace 2,\ldots,2000\rbrace$，则接下来允许写下的数字为

$$
\lbrace 2,\ldots,2000\rbrace  
\setminus\bigcup_{x\in S}\mathrm{Div}(x),  
$$

其中 $\mathrm{Div}(x)$ 表示 $x$ 的正因子集合。这恰好就是简化游戏 $G'$ 在黑板上已有数字集合 $S$ 时的合法行动集合。    

因此，原游戏先手写下 1 后的剩余博弈，与简化游戏 $G'$ 完全相同，只是行动双方的先后手身份发生了交换。    

另一方面，若原游戏的先手 A 首先写下一个大于 1 的整数，则由于 1 是该整数的因子，接下来双方都不能再写下 1。此后，双方只能写下 2 到 2000 之间的整数，原游戏与简化游戏 $G'$ 的合法行动规则相同，且行动顺序一致。      

现在讨论简化游戏 $G'$ 的胜负。    

由于每一步都只能写下一个此前未写过的数字，而可写数字的范围有限，游戏必定在有限步内结束。根据有限博弈的逆向归纳原理，简化游戏中必有一方拥有必胜策略。    

分两种情况讨论：

- **情形一：** 若简化游戏的先手 $A'$ 有必胜策略，则原游戏中的 $A$ 首先写下 $A'$ 的必胜策略在初始局面中所规定的那个数。由于该数属于 $2$ 到 $2000$ 的范围，因此这一步在原游戏中也是合法的。此后， $1$ 已不能再写下，双方的合法行动及行动顺序均与简化游戏相同。因此，A 可以继续按照 A' 的必胜策略行动，保证获胜。由于此后双方都不能写下 $1$，原游戏与简化游戏的行动完全对应。因此， $A$ 必胜。

- **情形二：** 若简化游戏的后手 $B'$ 有必胜策略，则原游戏中的 $A$ 首先写下 $1$。此后，原游戏的剩余局面与简化游戏的初始局面完全相同，但轮到原游戏的后手 B 行动。因此，B 相当于简化游戏的先手 $A'$，而 A 相当于简化游戏的后手 $B'$。于是，  $A$ 可以采用 $B'$ 的必胜策略，根据 $B$ 的每一步行动作出相应回应，从而保证获胜。具体而言，原游戏中 $B$ 的每一步行动，都对应于简化游戏 $G'$ 中先手 $A'$ 的相同行动；原游戏中的 A 则按照 $B'$ 的必胜策略，在对应局面中选择行动。由于两个游戏的合法行动集合完全相同，$B'$ 策略所指定的行动在原游戏中也始终合法。

两种情况都表明，原游戏的先手 $A$ 有必胜策略。因此，原游戏的先手必胜。    
 ■    

📘 **注记：此类游戏的几个特点**

上述证明还可以从以下几个方面理解：

1. **无和局。** 游戏中最多只能写下 2000 个不同的数字，且不能行动的一方判负，因此游戏必定结束，不存在和局。
2. **先行一步与策略转移。** 本题中，先手可以选择首先写下 $1$。由于 $1$ 的正因子只有 $1$ 自身，这一步不会禁止写下任何大于 $1$ 的数字。此后，剩余博弈与简化游戏 $G'$ 具有相同的合法行动规则，但双方的行动身份发生交换：原游戏中的后手相当于 $G'$ 中的先手，而原游戏中的先手相当于 $G'$ 中的后手。因此，原游戏中的先手可以采用 $G'$ 中后手的必胜策略。值得注意的是，这个论证依赖于本题中写下 $1$ 不会影响其他数字的合法性，不能据此认为在任意博弈中先行一步都不会使先手处于不利地位。
3. **公平性（对称性）。** 游戏规则对 A、B 两人完全相同，双方拥有相同的合法行动规则，区别仅在于行动顺序。
4. **完全信息。** 黑板上所有已经写下的数字都对双方公开，游戏没有隐藏信息，也没有随机因素。因此，双方都能根据当前局面判断所有合法行动。

📘**注记：非构造性存在性证明**    
这个证明并没有写出具体的取数规则，只说明“这样的策略一定存在”。      
这类证明称为非构造性存在性证明（non-constructive existence proof）。      
它依赖一个经典的逻辑技巧——策略偷换法（strategy stealing argument）：    

>策略偷换法（strategy-stealing argument）是一类常见的非构造性证明技巧。其基本思路是：在某些两人博弈中，如果先手能够作出一个特殊的初始行动，使得该行动不会妨碍后续策略的执行，并且行动之后的剩余博弈能够与原博弈建立适当的对应关系，那么先手便可能通过采用原本属于后手的必胜策略，证明自己也具有必胜策略。    
>这里所谓的「偷换策略」，并不是简单地复制对方的一系列行动，而是将对方的策略应用于与原博弈相对应的局面，并保证策略所指定的行动始终合法。因此，策略偷换法并不是适用于所有对称博弈的一般定理，其有效性取决于具体博弈中的行动规则和局面对应关系。    
>在本题中，先手首先写下 $1$，恰好满足上述条件：这一行动不会禁止写下任何大于 $1$ 的数字，且剩余博弈与简化游戏 $G'$ 具有相同的合法行动规则，只是双方的行动身份发生交换。    

💡上述证明过程，用更严谨的语言可以作如下描述。读者在学习本项目第二章后，可以回顾其中涉及的集合运算与策略对应关系。

**证明**

显然，规则蕴含“不能重复写同一个数”：若黑板上已有 $t$，再写 $t$ 就等于写下了已有数 $t$ 的一个因子（即它自身）。

定义简化游戏 $G'$：游戏规则与原游戏相同，但允许写的数的范围改为 $2$ 到 $2000$，先手记为 $A'$，后手记为 $B'$。

先考虑原游戏中先手 $A$ 的第一步写下 $1$ 的情形。此时黑板上已有集合 $\lbrace 1\rbrace$。由于 $1$ 的正因子只有 $1$ 自身，接下来允许写的数为 $\lbrace 2,3,\dots,2000\rbrace$。         

此后，设黑板上已有集合 $S=\lbrace 1\rbrace\cup T$，其中 $T\subseteq\lbrace 2,\dots,2000\rbrace$。根据规则，允许写的数为

$$
\begin{aligned}  
&\lbrace 2,\dots,2000\rbrace  
\setminus\bigcup_{x\in S}\mathrm{Div}(x)\  
={}&\lbrace 2,\dots,2000\rbrace  
\setminus\left(\mathrm{Div}(1)\cup  
\bigcup_{x\in T}\mathrm{Div}(x)\right)\  
={}&\lbrace 2,\dots,2000\rbrace  
\setminus\bigcup_{x\in T}\mathrm{Div}(x)  
\end{aligned}  
$$

这与简化游戏 $G'$ 中黑板上已有集合为 $T$ 时的允许行动集合完全相同。因此，原游戏在第一步写下 $1$ 后的剩余博弈，与 $G'$ 的博弈具有相同的合法行动及规则，只是双方的行动顺序和身份相反。    

再考虑原游戏中先手 $A$ 的第一步写下一个大于 $1$ 的数的情形。由于 $1$ 是任何正整数的因子， $A$ 写下这个数后， $1$ 就不能再写。因此，此后双方都只能在 $2$ 到 $2000$ 中选择数字，且合法行动规则与简化游戏 $G'$ 完全相同。    

现在讨论简化游戏 $G'$ 的胜负。由于数字不能重复，每次行动都会消耗一个数字，游戏至多进行有限步；不能行动者输，因此游戏不会出现和局。由有限完全信息博弈的逆向归纳， $G'$ 的先手或后手必有一方具有必胜策略。    

- 若 $A'$（简化游戏的先手）有必胜策略，则原游戏中的 $A$ 第一步写下 $A'$ 的必胜策略在初始局面中所规定的数。由于该数属于 $2$ 到 $2000$ 的范围，因此这一步在原游戏中也是合法的。此后， $1$ 已不能再写下，双方的合法行动及行动顺序均与简化游戏相同。因此， $A$ 可以照搬 $A'$ 的必胜策略，保证获胜。    

- 若 $B'$（简化游戏的后手）有必胜策略，则原游戏中的 $A$ 首先写下 $1$。此后双方的合法行动及规则与 $G'$ 相同，但行动顺序相反。轮到原游戏中的 $B$ 行动时，其处境相当于 $G'$ 中的先手 $A'$；原游戏中的 $A$ 则相当于 $G'$ 中的后手 $B'$。因此，  $A$ 可以采用 $B'$ 的必胜策略，根据 $B$ 的每一步行动作出相应回应，从而保证获胜。    

综上，无论 $G'$ 中哪一方具有必胜策略，原游戏中的 $A$ 都有必胜策略。故原游戏先手必胜，结论成立。

🔍 **思考：** 学有余力的读者可以考虑，如何将上述论证推广到一般的上界 $N$（即将 $2000$ 替换为任意整数 $N\geq 2$）。待完成相关知识的学习后，可以再尝试解答。

# 第二章

**习题 2.1.1**  证明 $\lbrace x \mid x = x \rbrace$ **不是**集合（即“所有对象组成的整体”不是集合）。    

**证明**     
**反设：** $A=\lbrace x\mid x=x\rbrace$ 是一个集合。根据定理 2.1.1，存在集合 $B$，使得： $B\notin A$。但是，根据 $A$ 的定义，所有集合都是 $A$ 的元素，因此： $B\in A$，这与 $B\notin A$ 矛盾。    
故： $\lbrace x\mid x=x\rbrace$ 不是集合。

**习题 2.1.2** 题干略，除了选肢 (2) (5) (7) 是错误的以外，其余的都是正确的。

**定理 2.1.2** 交集的基本性质

(1)  $A \cap A = A$ （交集的幂等律）    
**证明**     
考虑任意 $x \in A$，根据交集的定义， $A \cap A =\lbrace x \mid x \in A \text { 且 } x \in A \rbrace$。由分离公理可知 $\lbrace x \mid x \in A \text { 且 } x \in A \rbrace$ 是一个集合。不妨设 $B = \lbrace x \mid x \in A \text { 且 } x \in A \rbrace$。根据合取去取规则， $(x \in A \text { 且 } x \in A) \Rightarrow x \in A$；而根据合取引入规则 $x \in A \Rightarrow (x \in A \text { 且 } x \in A)$，因此 $(x \in A \text { 且 } x \in A) \Longleftrightarrow x \in A$[^2]，从而 $B = \lbrace x \mid x \in A \rbrace$。根据分离公理可知，对于任意 $x \in A$ 都有 $x \in B$，且对于任意 $x \in B$ 都有 $x \in A$。从而，根据子集的定义有 $A \subseteq B$ 且 $B \subseteq A$。由外延公理可得 $B=A$，也即 $A \cap A = A$。        
 ■

(2)  $A \cap B = B \cap A$ （交集的交换律）    
**证明**     
根据外延公理，要证 $A \cap B = B \cap A$ 即证 $A \cap B \subseteq B \cap A$ 且 $B \cap A \subseteq A \cap B$。
先证 $A \cap B \subseteq B \cap A$，由交集的定义可知 $B \cap A = \lbrace x \mid x \in B \text { 且 } x \in A \rbrace$。考虑任意 $x \in A \cap B$，都有 $x \in \lbrace x \mid x \in A \rbrace$ 且 $x \in \lbrace x \mid x \in B \rbrace$，由此根据交集和子集的定义可得， $A \cap B \subseteq \lbrace x \mid x \in B \text { 且 } x \in A \rbrace$，从而 $A \cap B \subseteq B \cap A$。    
同理可得 $B \cap A \subseteq A \cap B$。    
综上可得， $A \cap B = B \cap A$。    
 ■    

(4) $A \cap B \subseteq A$， $A \cap B \subseteq B$     
**证明**    
先证 $A \cap B \subseteq A$，考虑任意 $x \in A \cap B$，根据交集的定义可知 $A \cap B = \lbrace x \mid x \in B \text { 且 } x \in A \rbrace$。由合取消去规则可知，当 $x \in B \text { 且 } x \in A$ 时，必有 $x \in A$，因此由子集的定义可知 $A \cap B \subseteq A$。    
同理可得 $A \cap B \subseteq B$。    
 ■    

(5) $B \subseteq A \Longleftrightarrow A \cap B = B$ （交集的吸收率）    
**证明**    
（→）：假设 $B\subseteq A$。由定理 2.1.2 的 (4) 可知，$A\cap B\subseteq B$。下面证明 $B\subseteq A\cap B$。    
考虑任意 $x\in B$。由于 $B\subseteq A$，故 $x\in A$。因此 $x\in A$ 且 $x\in B$，根据交集的定义，$x\in A\cap B$。于是 $B\subseteq A\cap B$。由外延公理可得 $A\cap B=B$。      

（←）：由 $A\cap B=B$ 及交集的定义可知，对任意 $x\in B$，都有 $x\in A\cap B$，因而 $x\in A$。故 $B\subseteq A$，命题得证。   
综上所述， $B \subseteq A \Longleftrightarrow A \cap B = B$。    
 ■    

(6) $A \cap \varnothing = \varnothing$    
**证明**    
根据外延公理，要证 $A \cap \varnothing = \varnothing$，需证 $A \cap \varnothing \subseteq \varnothing$ 且 $\varnothing \subseteq A \cap \varnothing$。    
先证 $A \cap \varnothing \subseteq \varnothing$。 考虑任意 $x \in A \cap \varnothing$，根据分离公理和交集的定义可知 $A \cap \varnothing = \lbrace x \mid x \in A \text { 且 } x \in \varnothing \rbrace$ 是一个集合。根据合取消除规则和子集的定义可知 $\lbrace x \mid x \in A \text { 且 } x \in \varnothing \rbrace \subseteq \lbrace x \mid x \in \varnothing \rbrace$，即 $A \cap \varnothing \subseteq \varnothing$。    
再证 $\varnothing \subseteq A \cap \varnothing$。因为空集没有元素，不存在 $x\in\varnothing$ 使得 $x\notin A\cap\varnothing$，故 $\varnothing \subseteq A\cap\varnothing$。[^3]     
综上所述， $A \cap \varnothing = \varnothing$。    
 ■    

(7) 若 $A \subseteq C,\, B \subseteq D$，则 $A \cap B \subseteq C \cap D$ （交集的单调性）
**证明**    
考虑任意 $x \in A \cap B$，因为 $A \subseteq C,\, B \subseteq D$，由子集和交集的定义可知 $x \in C$ 且 $x \in D$，即 $x \in C \cap D$。从而根据子集的定义可知，对于任意的 $x \in A \cap B$ 都有 $x \in C \cap D$，即 $A \cap B \subseteq C \cap D$。    
 ■    

(8) 如果 $C \subseteq A$ 且 $C \subseteq B$，则 $C \subseteq A \cap B$    
**证明**    
考虑任意 $x \in C$，因为 $C \subseteq A$ 且 $C \subseteq B$，由子集定义得 $x \in A$ 且 $x \in B$，从而根据交集的定义和分离公理可知  $\lbrace x \mid x \in A \text { 且 } x \in B \rbrace= A \cap B$ 是一个集合。因此根据子集的定义可知 $C \subseteq A \cap B$。    
 ■    

**定理 2.1.8**    
(2) $\mathcal P(A)\subseteq\mathcal P(B) \Longrightarrow A\subseteq B$。    
**证明**    
由子集的自反性可知显然有 $A\subseteq A$，故根据幂集的定义可知 $A\in\mathcal P(A)$，又因为 $\mathcal P(A)\subseteq\mathcal P(B)$，由子集的定义可知 $A\in\mathcal P(B)$，再根据幂集的定义可知 $A\subseteq B$。    
 ■    

(3) $\mathcal P(A)=\mathcal P(B)\Longleftrightarrow A=B$。    
**证明**    
（→）：当 $\mathcal P(A)=\mathcal P(B)$ 时，由外延公理和子集的定义可知 $\mathcal P(A)\subseteq\mathcal P(B)$ 且 $\mathcal P(B)\subseteq\mathcal P(A)$。从而由 (2) 可知 $A\subseteq B$ 且 $B\subseteq A$，故由子集的反对称性得 $A=B$。    
（←）：当 $A=B$ 时，取任意 $x\in\mathcal P(A)$，由幂集的定义可知 $x\subseteq A$。又由于 $A=B$，根据外延公理和子集的定义可知 $x\subseteq B$，从而根据幂集的定义可知 $x\in\mathcal P(B)$，再根据子集的定义可知 $\mathcal P(A)\subseteq\mathcal P(B)$。同理可得 
$\mathcal P(B)\subseteq\mathcal P(A)$，于是 $\mathcal P(A)=\mathcal P(B)$。    
 ■        

(4) $\mathcal P(A)\in\mathcal P(B)\Longrightarrow A\in B$。    
**证明**    
由 $\mathcal P(A)\in\mathcal P(B$) 及幂集的定义知 $\mathcal P(A)\subseteq B$。又因为子集的自反性可知 $A\subseteq A$，故根据子集的定义和幂集公理可知 $A\in\mathcal P(A)$，从而通过 $\mathcal P(A)\subseteq B$ 和子集的定义可得 $A\in B$。    
 ■        

(5) $\mathcal P(A)\cap\mathcal P(B)=\mathcal P(A\cap B)$。     
**证明**    
根据外延公理，要证 $\mathcal P(A)\cap\mathcal P(B)=\mathcal P(A\cap B)$，即证 $\mathcal P(A)\cap\mathcal P(B)\subseteq\mathcal P(A\cap B)$ 且 $\mathcal P(A\cap B)\subseteq\mathcal P(A)\cap\mathcal P(B)$。    
先证 $\mathcal P(A)\cap\mathcal P(B)\subseteq\mathcal P(A\cap B)$：考虑任意 $x\in\mathcal P(A)\cap\mathcal P(B)$，由交集的定义可知， $x\in\mathcal P(A)$ 且 $x\in\mathcal P(B)$，从而由幂集的定义可知， $x\subseteq A$ 且 $x\subseteq B$，因此 $x\subseteq A\cap B$。故由幂集的定义可知 $x\in\mathcal P(A\cap B)$，从而 $\mathcal P(A)\cap\mathcal P(B) \subseteq \mathcal P(A\cap B)$。    
再证 $\mathcal P(A\cap B)\subseteq\mathcal P(A)\cap\mathcal P(B)$：考虑任意 $x\in\mathcal P(A\cap B)$，由幂集的定义的定义可知 $x\subseteq A\cap B$。而由交集的定义又可得 $A\cap B\subseteq A$ 且 $A\cap B\subseteq B$，故 $x\subseteq A$  且 $x\subseteq B$，从而 $x\in\mathcal P(A)$ 且 $x\in\mathcal P(B)$。因此由交集的定义可知 $x\in\mathcal P(A)\cap\mathcal P(B)$，故根据子集的定义可得 $\mathcal P(A\cap B) \subseteq \mathcal P(A)\cap\mathcal P(B)$。    
 ■        

(6) $\mathcal P(A)\cup\mathcal P(B)\subseteq\mathcal P(A\cup B)$。    
**证明**    
考虑任意 $x\in\mathcal P(A)\cup\mathcal P(B)$，有并集公理可知 $x\in\mathcal P(A)$ 或 $x\in\mathcal P(B)$。从而由幂集的定义可知， $x\subseteq A$ 或 $x\subseteq B$。又因为通过并集的定义可知 $A\subseteq A\cup B$ 且 $B\subseteq A\cup B$，故无论哪种情况都有 $x\subseteq A\cup B$。于是 $x\in\mathcal P(A\cup B)$。因此 $\mathcal P(A)\cup\mathcal P(B) \subseteq \mathcal P(A\cup B)$。[^4]

**习题 2.2.1** 证明： $(x,y,z)=(s,t,u)$ 当且仅当 $x=s,y=t,z=u$。    
**证明**    
由定义可知， $(x,y,z)=((x,y),z)$ $(s,t,u)=((s,t),u)$。假设 $(x,y,z)=(s,t,u)$， 则 $((x,y),z)=((s,t),u)$。根据引理 2.2.1 可知， $(x,y)=(s,t),z=u$。再次利用引理 2.2.1 可知， $x=s,y=t$。因此 $x=s,y=t,z=u$。

反之，若 $x=s,y=t,z=u$，则 $(x,y)=(s,t)$。从而 $((x,y),z)=((s,t),u)$，即 $(x,y,z)=(s,t,u)$。故 $(x,y,z)=(s,t,u)$ 当且仅当 $x=s,y=t,z=u$。    

**习题 2.2.2** 设 $A=\lbrace 1,2,3,4\rbrace , \qquad B=\lbrace 2,3,4,5\rbrace$，求 $A\times B$。    
**解**    
设 $A=\lbrace 1,2,3,4\rbrace , B=\lbrace 2,3,4,5\rbrace$。根据笛卡儿积的定义， $A\times B = \lbrace (a,b)\mid a\in A,\ b\in B\rbrace$。    

因此   
$A\times B=  \lbrace  (1,2),(1,3),(1,4),(1,5),  (2,2),(2,3),(2,4),(2,5),  (3,2),(3,3),(3,4),(3,5),  (4,2),(4,3),(4,4),(4,5)  \rbrace$    

（即 $A\times B$ 共含有 $16$ 个有序对。）    

**习题 2.2.3** 设集合 $A$ 恰含有 $n$ 个元素，集合 B 恰含有 $m$ 个元素，问 $A\times B$ 含有几个元素？        
**解**    
根据定义， $A\times B = \lbrace (a,b)\mid a\in A,\ b\in B\rbrace$ 对于每一个 $a\in A$，都有 $(a,b)$ 这样的有序对，其中 $b$ 可以取 $B$ 中任意一个元素。    
由于 $B$ 有 $m$ 个元素，因此固定一个 $a$ 时，可得到 $m$ 个不同的有序对。而 $A$ 有 $n$ 个元素，因此这样的选择共有 $n$ 组。    
我们不妨把 $A\times B$ 含有的元素个数写作 $|A\times B|$。于是 $|A\times B| = m+m+\cdots+m \quad(n\text{ 次}) = nm$。故 $|A\times B|=nm$。    

**习题 2.2.4** 设 $A\times B = B\times A$。证明： $A=\varnothing \quad\text{或}\quad B=\varnothing \quad\text{或}\quad A=B$。    
**证明**    
若 $A=\varnothing$，则根据笛卡儿积的定义， $A\times B = \lbrace (a,b)\mid a\in A,\ b\in B\rbrace$。由于空集没有元素，因此不存在 $a\in A$，从而不存在满足 $a\in A, b\in B$ 的有序对 $(a,b)$。
故 $A\times B=\varnothing$。同理， $B\times A = \lbrace (b,a)\mid b\in B,\ a\in A\rbrace  = \varnothing$ 于是 $A\times B = \varnothing = B\times A$ 因此结论成立。     

$B=\varnothing$ 的情形完全类似。    

下面假设 $A\neq\varnothing,  B\neq\varnothing$，我们证明 $A=B$。
先证 $A\subseteq B$     
考虑任意 $a\in A$，由于 $B\neq\varnothing$，存在 $b\in B$，于是 $(a,b)\in A\times B$。    
由题设 $A\times B=B\times A$ 故 $(a,b)\in B\times A$。根据笛卡儿积的定义， $a\in B, b\in A$。因此任意 $a\in A$ 都属于 $B$， 故 $A\subseteq B$。    
再证 $B\subseteq A$    
考虑任意 $b\in B$，由于 $A\neq\varnothing$，存在 $a\in A$，于是 $(a,b)\in A\times B$。    
由题设， $(a,b)\in B\times A$。因此 $b\in A$，故 $B\subseteq A$。    
由外延公理可知，此时 $A=B$。    

综上，当 $A\times B = B\times A$ 时， $A=\varnothing \quad\text{或}\quad B=\varnothing \quad\text{或}\quad A=B$。    
 ■        

**习题 2.2.5** 证明：当 $R$ 为一个关系时， $\mathrm{dom}(R)$ 和 $\mathrm{ran}(R)$ 均为集合。    
**证明**    
先证 $\mathrm{dom}(R)$ 为集合。    

由定义可知， $\mathrm{dom}(R)=\lbrace x\mid\exists y,\ (x,y)\in R\rbrace$。    
由于 $R$ 是关系，因此 $R$ 的每个元素都是有序对。设 $(x,y)\in R$。根据有序对的定义， $(x,y)=\lbrace\lbrace x\rbrace,\lbrace x,y\rbrace\rbrace$。    
于是 $\lbrace x\rbrace\in(x,y)$，从而 $x\in\bigcup(x,y)$。又因为 $(x,y)\in R$，所以 $(x,y)\in\bigcup R$，进而 $x\in\bigcup\bigcup R$。

因此， $\mathrm{dom}(R)=\lbrace x\in\bigcup\bigcup R\mid\exists y,\ (x,y)\in R\rbrace$。    

由于 $R$ 为集合，根据广义并公理，$\bigcup R$ 是集合；再次应用广义并公理，$\bigcup\bigcup R$ 也是集合。于是根据分离公理， $\lbrace x\in\bigcup\bigcup R\mid\exists y,\ (x,y)\in R\rbrace$ 是集合。故 $\mathrm{dom}(R)$ 是集合。    

再证 $\mathrm{ran}(R)$ 为集合。    
由定义可知， $\mathrm{ran}(R)=\lbrace y\mid\exists x,\ (x,y)\in R\rbrace$。    
若 $(x,y)\in R$，则 $\lbrace x,y\rbrace\in(x,y)$，从而 $y\in\bigcup(x,y)$。又因为 $(x,y)\in R$，所以 $(x,y)\in\bigcup R$，进而 $y\in\bigcup\bigcup R$。    

故 $\mathrm{ran}(R)=\lbrace y\in\bigcup\bigcup R\mid\exists x,\ (x,y)\in R\rbrace$。    

前面已经说明 $\bigcup\bigcup R$ 是集合。因此根据分离公理，$\mathrm{ran}(R)$ 也是集合。    

综上，$\mathrm{dom}(R)$ 和 $\mathrm{ran}(R)$ 均为集合。    
 ■        

**引理 2.2.2** 设 $R$ 为关系。     
(1) $\mathrm{dom}(R) = \mathrm{ran}(R^{-1})$。    
**证明**    
根据外延公理，要证 $\mathrm{dom}(R) = \mathrm{ran}(R^{-1})$，需证 $\mathrm{dom}(R)\subseteq \mathrm{ran}(R^{-1})$ 且 $\mathrm{ran}(R^{-1})\subseteq \mathrm{dom}(R)$。    

先证 $\mathrm{dom}(R)\subseteq \mathrm{ran}(R^{-1})$。    
任取 $x\in\mathrm{dom}(R)$ 根据定义域的定义，存在 $y$ 使得 $(x,y)\in R$。根据逆关系的定义， $(y,x)\in R^{-1}$。于是存在 $y$ 使得 $(y,x)\in R^{-1}$。根据值域的定义， $x\in\mathrm{ran}(R^{-1})$。故 $\mathrm{dom}(R)\subseteq \mathrm{ran}(R^{-1})$。    

再证 $\mathrm{ran}(R^{-1})\subseteq \mathrm{dom}(R)$。    
任取 $x\in\mathrm{ran}(R^{-1})$，根据值域的定义，存在 $y$ 使得 $(y,x)\in R^{-1}$。根据逆关系的定义， $(x,y)\in R$。因此存在 y 使得 $(x,y)\in R$。根据定义域的定义， $x\in\mathrm{dom}(R)$。故 $\mathrm{ran}(R^{-1}) \subseteq \mathrm{dom}(R)$。    

综上， $\mathrm{dom}(R)=\mathrm{ran}(R^{-1})$。    
 ■        

(2) $\mathrm{ran}(R) = \mathrm{dom}(R^{-1})$。    
**证明**    
根据外延公理，要证 $\mathrm{ran}(R) = \mathrm{dom}(R^{-1})$，需证 $\mathrm{ran}(R)\subseteq \mathrm{dom}(R^{-1})$ 且 $\mathrm{dom}(R^{-1}) \subseteq \mathrm{ran}(R)$。    
先证 $\mathrm{ran}(R)\subseteq \mathrm{dom}(R^{-1})$。    
任取 $y\in\mathrm{ran}(R)$，根据值域的定义，存在 $x$ 使得 $(x,y)\in R$。由逆关系的定义， $(y,x)\in R^{-1}$，因此存在 $x$ 使得 $(y,x)\in R^{-1}$。根据定义域的定义， $y\in\mathrm{dom}(R^{-1})$。故 $\mathrm{ran}(R)\subseteq \mathrm{dom}(R^{-1})$。    

再证 $\mathrm{dom}(R^{-1}) \subseteq \mathrm{ran}(R)$。    
任取 $y\in\mathrm{dom}(R^{-1})$。根据定义域的定义，存在 $x$ 使得 $(y,x)\in R^{-1}$。由逆关系的定义， $(x,y)\in R$，因此存在 $x$ 使得 $(x,y)\in R$。
根据值域的定义， $y\in\mathrm{ran}(R)$。故 $\mathrm{dom}(R^{-1}) \subseteq \mathrm{ran}(R)$。    

综上， $\mathrm{ran}(R)=\mathrm{dom}(R^{-1})$。    
 ■        

(3) $(R^{-1})^{-1}=R$。    
**证明**    
根据外延公理，需证明两者的元素完全相同。    

任取有序对 $(x,y)$，则根据逆关系的定义， $(x,y)\in (R^{-1})^{-1}$ 当且仅当 $(y,x)\in R^{-1}$。再次根据逆关系的定义 $(y,x)\in R^{-1}$，当且仅当 $(x,y)\in R$ 。    

因此，对于任意有序对 $(x,y)$， $(x,y)\in (R^{-1})^{-1}$ 当且仅当 $(x,y)\in R$。    

故根据外延公理， $(R^{-1})^{-1}=R$。   
 ■        

**引理 2.2.3** 设 $R_1,R_2,R_3$​ 为关系。       
(2) $(R_2\cdot R_1)^{-1} = R_1^{-1}\cdot R_2^{-1}$。    
**证明**    
根据外延公理，要证 $(R_2\cdot R_1)^{-1} = R_1^{-1}\cdot R_2^{-1}$，需证 $(R_2\cdot R_1)^{-1} \subseteq R_1^{-1}\cdot R_2^{-1}$ 且 $R_1^{-1}\cdot R_2^{-1} \subseteq (R_2\cdot R_1)^{-1}$。    

先证 $(R_2\cdot R_1)^{-1} \subseteq R_1^{-1}\cdot R_2^{-1}$。    
考虑任意 $(x,y)\in (R_2\cdot R_1)^{-1}$，根据逆关系的定义， $(y,x)\in R_2\cdot R_1$。
再根据复合关系的定义，存在 $z$ 使得 $yR_1z \quad\text{且}\quad zR_2x$。根据逆关系的定义， $zR_1^{-1}y \quad\text{且}\quad xR_2^{-1}z$，于是 $xR_2^{-1}z \quad\text{且}\quad zR_1^{-1}y$。再根据复合关系的定义， $x(R_1^{-1}\cdot R_2^{-1})y$，故 $(x,y)\in R_1^{-1}\cdot R_2^{-1}$，从而 $(R_2\cdot R_1)^{-1} \subseteq R_1^{-1}\cdot R_2^{-1}$。    

下证 $R_1^{-1}\cdot R_2^{-1} \subseteq (R_2\cdot R_1)^{-1}$。    
考虑任意 $(x,y)\in R_1^{-1}\cdot R_2^{-1}$，根据复合关系的定义，存在 $z$ 使得 $xR_2^{-1}z \quad\text{且}\quad zR_1^{-1}y$。根据逆关系的定义， $zR_2x \quad\text{且}\quad yR_1z$。于是 $yR_1z \quad\text{且}\quad zR_2x$。根据复合关系的定义， $y(R_2\cdot R_1)x$。再根据逆关系的定义， $x(R_2\cdot R_1)^{-1}y$，故 $(x,y)\in (R_2\cdot R_1)^{-1}$，从而 $R_1^{-1}\cdot R_2^{-1} \subseteq (R_2\cdot R_1)^{-1}$。    

综上可得 $(R_2\cdot R_1)^{-1} = R_1^{-1}\cdot R_2^{-1}$。    
 ■        

**习题 2.2.6** 举例说明： $R_2\cdot R_1 \neq R_1\cdot R_2$，即关系复合一般不满足交换律。    
**解**    
设 $R_1=\lbrace (1,2)\rbrace , \qquad R_2=\lbrace (2,3)\rbrace$。    

先求 $R_2\cdot R_1$。由于 $1\,R_1\,2,\qquad 2\,R_2\,3$，根据复合关系的定义， $1(R_2\cdot R_1)3$。故 $R_2\cdot R_1=\lbrace (1,3)\rbrace$。    

再求 $R_1\cdot R_2$。若 $(x,y)\in R_1\cdot R_2$，则根据复合关系的定义，必须存在元素 $z$，使得 $xR_2z,\qquad zR_1y$。    
但 $R_2=\lbrace (2,3)\rbrace$，故只能有 $x=2$、$z=3$。另一方面，$R_1=\lbrace (1,2)\rbrace$，因此 $3R_1y$ 对任何 $y$ 都不成立。故不存在满足条件的中间元素 $z$，于是 $R_1\cdot R_2=\varnothing$。

因此， $R_2\cdot R_1=\lbrace (1,3)\rbrace\neq\varnothing=R_1\cdot R_2$。    

所以，关系复合一般不满足交换律。    


**习题 2.2.7** 证明： $\mathrm{dom}(R_2\cdot R_1) \subseteq \mathrm{dom}(R_1)$， $\mathrm{ran}(R_2\cdot R_1) \subseteq \mathrm{ran}(R_2)$，并举例说明上述包含关系未必是相等关系。    
**证明**    
先证 $\mathrm{dom}(R_2\cdot R_1) \subseteq \mathrm{dom}(R_1)$。    
考虑任意 $x\in\mathrm{dom}(R_2\cdot R_1)$，根据定义域的定义，存在 $y$ 使得 $x(R_2\cdot R_1)y$。根据复合关系的定义，存在 $z$ 使得 $xR_1z \quad\text{且}\quad zR_2y$。由 $xR_1z$ 可知，存在元素 $z$ 使得 $(x,z)\in R_1$。根据定义域的定义， $x\in\mathrm{dom}(R_1)$，故 $\mathrm{dom}(R_2\cdot R_1) \subseteq \mathrm{dom}(R_1)$。    

下证 $\mathrm{ran}(R_2\cdot R_1) \subseteq \mathrm{ran}(R_2)$。    
考虑任意 $y\in\mathrm{ran}(R_2\cdot R_1)$，根据值域的定义，存在 $x$ 使得 $x(R_2\cdot R_1)y$。根据复合关系的定义，存在 $z$ 使得 $xR_1z \quad\text{且}\quad zR_2y$。由 $zR_2y$ 可知，存在元素 $z$ 使得 $(z,y)\in R_2$。根据值域的定义， $y\in\mathrm{ran}(R_2)$，故 $\mathrm{ran}(R_2\cdot R_1) \subseteq \mathrm{ran}(R_2)$。

**例子**    
先取 $R_1=\lbrace (1,2),(3,4)\rbrace,\qquad R_2=\lbrace (2,5)\rbrace$。    
根据复合关系的定义，只有 $R_1$ 中的有序对 $(1,2)$ 能与 $R_2$ 中的有序对 $(2,5)$ 复合，因此 $R_2\cdot R_1=\lbrace (1,5)\rbrace$。    
于是， $\mathrm{dom}(R_2\cdot R_1)=\lbrace 1\rbrace,\qquad\mathrm{dom}(R_1)=\lbrace 1,3\rbrace$。    

因此， $\mathrm{dom}(R_2\cdot R_1)\subsetneq\mathrm{dom}(R_1)$。    

另一方面， $\mathrm{ran}(R_2\cdot R_1)=\lbrace 5\rbrace,\qquad\mathrm{ran}(R_2)=\lbrace 5\rbrace$。    

此时，值域的包含关系恰好是等号。    

为了说明值域的包含关系也可能是严格的，我们保持 $R_1$ 不变，在原来的 $R_2$ 中增加一个有序对 $(6,7)$，即取 $R_2=\lbrace (2,5),(6,7)\rbrace$。    
由于 $R_1$ 的值域为 $\lbrace 2,4\rbrace$，新增的有序对 $(6,7)$ 无法参与关系复合，因此仍有 $R_2\cdot R_1=\lbrace (1,5)\rbrace$。    

于是，$\mathrm{ran}(R_2\cdot R_1)=\lbrace 5\rbrace,\qquad\mathrm{ran}(R_2)=\lbrace 5,7\rbrace$。    

故 $\mathrm{ran}(R_2\cdot R_1)\subsetneq\mathrm{ran}(R_2)$。    

综上，上述两个包含关系一般都不能改写为等号。    
 ■        

**习题 2.2.8**    
(1) 设 $R$ 为关系，求 $R^{-1}\cdot R$。    
**解**    
根据复合关系的定义， $(x,y)\in R^{-1}\cdot R$ 当且仅当存在元素 $z$，使得 $xRz \quad\text{且}\quad zR^{-1}y$。根据逆关系的定义， $zR^{-1}y \iff yRz$。因此， $(x,y)\in R^{-1}\cdot R$ 当且仅当存在元素 $z$，使得 $xRz \quad\text{且}\quad yRz$。故 $R^{-1}\cdot R = \lbrace (x,y)\mid \exists z,\ xRz\text{ 且 }yRz\rbrace$。    
 ■        
💡**注意**：    
$(x,y)\in R^{-1}\cdot R$ 并不意味着 $xRy$ 或 $yRx$，它只意味着存在某个元素 $z$，使得 $xRz\text{ 且 } yRz$。因此， $R^{-1}\cdot R$ 一般与 $R$ 并不是同一个关系。    

(2) 设 $R$ 为自然数集 $\mathbb N$ 上的小于关系，即 $R = \lbrace (m,n)\mid m<n \rbrace$，求 $R\cdot R$。    


**解**

根据复合关系的定义，$(m,n)\in R\cdot R$ 当且仅当存在自然数 $k$，使得 $m<k$ 且 $k<n$。因此， $(m,n)\in R\cdot R\iff \exists k\in\mathbb N,\ m<k<n$。    

这里需要用到自然数的离散性。也就是，对于自然数 $m,n$，存在自然数 $k$ 满足 $m<k<n$，当且仅当 $m+1<n$。    
事实上，若存在这样的自然数 $k$，由 $m<k$ 以及自然数的离散性可知 $m+1\leq k$。结合 $k<n$，得到 $m+1<n$。反过来，若 $m+1<n$，取 $k=m+1$，则 $k\in\mathbb N$ 且 $m<k<n$。    
因此， $R\cdot R=\lbrace(m,n)\mid m+1<n\rbrace$。    
等价地，也可以写为$R\cdot R=\lbrace(m,n)\mid n-m\geq 2\rbrace$。    
 ■        

**定理 2.2.2**    
设 $R$ 为二元关系， $A,B\subseteq\mathrm{dom}(R)$为两个集合，则     
(1) $R[A] \subseteq R[A\cup B]$。     
**证明**     
考虑任意 $y\in R[A]$，根据像的定义，存在 $x\in A$ 使得 $xRy$。由于 $A\subseteq A\cup B$，故 $x\in A\cup B$。而根据像的定义， $R[A\cup B] = \lbrace y\mid \exists x\in A\cup B,\ xRy\rbrace$，即 $y\in R[A\cup B]$，因此 $R[A]\subseteq R[A\cup B]$。    
 ■        

(3) $R[A\cap B] \subseteq R[A]\cap R[B]$。    
**证明**    
考虑任意 $y\in R[A\cap B]$，根据像的定义，存在 $x\in A\cap B$，使得 $xRy$。由交集的定义可知， $x\in A \quad\text{且}\quad x\in B$。于是根据像的定义，
$y\in R[A]$ 且 $y\in R[B]$，因此 $y\in R[A]\cap R[B]$。故 $R[A\cap B] \subseteq R[A]\cap R[B]$。    
 ■        

💡**注意**    
一般情况下， $R[A\cap B] \neq R[A]\cap R[B]$。    
原因在于， $R[A]\cap R[B]$ 中的同一个元素 $y$，可能分别由 $A$ 和 $B$ 中**不同**的元素对应得到，而不一定存在一个属于 $A\cap B$ 的元素对应到 $y$。因此只能得到包含关系，而未必能够得到相等关系。    

例如：    
设 $R=\lbrace (a,b),(a,c),(b,c),(c,b)\rbrace  A=\lbrace a,b\rbrace$， $B=\lbrace b,c\rbrace$，则 $A\cap B=\lbrace b\rbrace$。因此， $R[A\cap B] = R[\lbrace b\rbrace ] = \lbrace c\rbrace$。    
另一方面 $R[A] = \lbrace b,c\rbrace$ ， $R[B] = \lbrace b,c\rbrace$，于是 $R[A]\cap R[B] = \lbrace b,c\rbrace$。故 $R[A\cap B] = \lbrace c\rbrace  \neq \lbrace b,c\rbrace  = R[A]\cap R[B]$。    

**习题 2.2.9**    
设 $R_1,R_2$ 为两个关系， $A$ 为集合，证明 $(R_2\cdot R_1)[A] = R_2[R_1[A]]$。    
**证明**    
下面分别证明两个集合互相包含，从而通过外延公理证明命题成立。    

先证 $(R_2\cdot R_1)[A]\subseteq R_2[R_1[A]]$：    
设 $y\in(R_2\cdot R_1)[A]$，根据像的定义，存在 $x\in A$ 使得 $(x,y)\in R_2\cdot R_1$。    
由关系复合的定义，存在某个元素 $z$，满足 $(x,z)\in R_1, \quad (z,y)\in R_2$。由 $x\in A,\quad (x,z)\in R_1$ 可知 $z\in R_1[A]$。再由 $(z,y)\in R_2$ 得到 $y\in R_2[R_1[A]]$。    
因此， $(R_2\cdot R_1)[A] \subseteq R_2[R_1[A]]$。    

再证 $R_2[R_1[A]] \subseteq (R_2\cdot R_1)[A]$：    
设 $y\in R_2[R_1[A]]$，根据像的定义，存在 $z\in R_1[A]$ 使得 $(z,y)\in R_2$。又因为 $z\in R_1[A]$，所以存在 $x\in A$，满足 $(x,z)\in R_1$。    
于是 $(x,z)\in R_1,\quad (z,y)\in R_2$，根据关系复合的定义， $(x,y)\in R_2\cdot R_1$。再由 $x\in A$，得到 $y\in(R_2\cdot R_1)[A]$。    
因此， $R_2[R_1[A]] \subseteq (R_2\cdot R_1)[A]$。    

综上， $(R_2\cdot R_1)[A] = R_2[R_1[A]]$。    
 ■        

**习题 2.2.10** 设 $R$ 为关系，证明： $R[\varnothing]=\varnothing,\quad R^{-1}[\varnothing]=\varnothing$。    
**证明**    
先证明 $R[\varnothing]=\varnothing$。    
设 $y\in R[\varnothing]$，根据像的定义，存在 $x\in\varnothing$ 使得 $(x,y)\in R$。然而空集没有任何元素，因此不存在这样的 $x$，产生矛盾。故 $R[\varnothing]$ 中没有元素，即 $R[\varnothing]=\varnothing$。    
再证明 $R^{-1}[\varnothing]=\varnothing$。    
设 $y\in R^{-1}[\varnothing]$，根据像集的定义，存在 $x\in\varnothing$ 使得 $(x,y)\in R^{-1}$。同样，由于空集没有任何元素，这样的 $x$ 不存在，矛盾。因此， $R^{-1}[\varnothing]$ 也没有元素，即 $R^{-1}[\varnothing]=\varnothing$。    
综上， $R[\varnothing]=\varnothing, \qquad R^{-1}[\varnothing]=\varnothing$。    

**习题 2.2.11** 设 $R$ 为集合 $A$ 上的关系，证明：    
(1) $R \text{ 是自反的 } \Longleftrightarrow \mathrm{ID}_A \subseteq R$。    
**证明**    
先证必要性。    
设 $R$ 是自反的。任取 $(x,x)\in ID_A$，则 $x\in A$。由于 $R$ 具有自反性，因此 $xRx$，即 $(x,x)\in R$。因此 $ID_A\subseteq R$。    
再证充分性。    
设 $ID_A\subseteq R$。任取 $x\in A$，则 $(x,x)\in ID_A$。 由 $ID_A\subseteq R$ 可知 $(x,x)\in R$，即 $xRx$。因此 $R$ 是自反的。    
 ■        

(2) $R \text{ 是对称的 } \Longleftrightarrow R=R^{-1}$。    
**证明**    
先证必要性。    
设 $R$ 是对称的。任取 $(x,y)\in R$，由于 $R$ 具有对称性，有 $yRx$，即 $(y,x)\in R$。根据逆关系的定义， $(x,y)\in R^{-1}$。因此 $R\subseteq R^{-1}$。另一方面，任取 $(x,y)\in R^{-1}$。根据逆关系的定义，有 $(y,x)\in R$。由于 $R$ 具有对称性，有 $xRy$，即 $(x,y)\in R$。因此 $R^{-1}\subseteq R$。故 $R=R^{-1}$。    
再证充分性。    
设 $R=R^{-1}$。任取 $(x,y)\in R$，由于 $R=R^{-1}$，故 $(x,y)\in R^{-1}$。根据逆关系的定义，有 $(y,x)\in R$，即 $yRx$。因此 $R$ 是对称的。     
 ■        

(3) $R \text{ 是传递的 } \Longleftrightarrow R\cdot R \subseteq R$。    
**证明**     
先证必要性。    
设 $R$ 是传递的。任取 $(x,z)\in R\cdot R$，根据关系复合的定义，存在 $y\in A$，使得 $(x,y)\in R,\quad (y,z)\in R$。由于 $R$ 具有传递性，有 $xRz$，即 $(x,z)\in R$。因此 $R\cdot R\subseteq R$。     
再证充分性。    
设 $R\cdot R\subseteq R$。任取 $xRy,\quad yRz$，根据关系复合的定义， $(x,z)\in R\cdot R$。由 $R\cdot R\subseteq R$ 可知 $(x,z)\in R$，即 $xRz$。因此 $R$ 是传递的。    
 ■        

**习题 2.2.12** 设 $R$ 为集合 $A$ 上的偏序， $B\subseteq A$。    
(1) $R^{-1}$ 也是 $A$ 上的偏序；    
**证明**    
显然，需要证明 $R^{-1}$ 具有自反性、反对称性[^7]和传递性。    
**(i) 自反性**   
任取 $x\in A$。由于 $R$ 是偏序，因此 $xRx$。而逆关系只是交换有序对的两个分量，对于有序对 $(x,x)$ 而言，交换前后并没有变化，因此仍有 $xR^{-1}x$。故 $R^{-1}$ 具有自反性。    

**(ii) 反对称性**    
设 $xR^{-1}y,\quad yR^{-1}x$。根据逆关系的定义， $yRx,\quad xRy$。由于 $R$ 具有反对称性，因此必然有 $x=y$。故 $R^{-1}$ 具有反对称性。    

**(iii) 传递性**    
设 $xR^{-1}y,\quad yR^{-1}z$。根据逆关系的定义， $yRx,\quad zRy$。由于 $R$ 具有传递性， $zRx$。再由逆关系的定义， $xR^{-1}z$。故 $R^{-1}$ 具有传递性。    

综上， $R^{-1}$ 是 $A$ 上的偏序。    
 ■        

(2) $R\!\upharpoonright_B$​ 是 $B$ 上的偏序。其中， $R\!\upharpoonright_B$ 表示关系 $R$ 在集合 $B$ 上的限制，即 $R\!\upharpoonright_B = R\cap(B\times B)$。[^8]    
**证明**    
显然需要证明 $R\upharpoonright_B$ 具有自反性、反对称性和传递性。

**(i) 自反性**    
任取 $x\in B$。由于 $R$ 是偏序， $xRx$。又因为 $(x,x)\in B\times B$，故 $(x,x)\in R\cap(B\times B)=R\upharpoonright_B$。因此 $x(R\upharpoonright_B)x$。故 $R\upharpoonright_B$ 具有自反性。    

**(ii) 反对称性**    
设 $x(R\upharpoonright_B)y,\quad y(R\upharpoonright_B)x$。根据限制关系的定义， $xRy,\quad yRx$。由于 $R$ 具有反对称性， $x=y$。故 $R\upharpoonright_B$ 具有反对称性。    

**(iii) 传递性**    
设 $x(R\upharpoonright_B)y,\quad y(R\upharpoonright_B)z$。根据限制关系的定义， $xRy,\quad yRz$。由于 $R$ 具有传递性， $xRz$。又因为 $x,z\in B$，故 $(x,z)\in B\times B$。因此 $(x,z)\in R\cap(B\times B)=R\upharpoonright_B$，即 $x(R\upharpoonright_B)z$。故 $R\upharpoonright_B$ 具有传递性。    

综上， $R\upharpoonright_B$ 是 $B$ 上的偏序。    
 ■        

**引理 2.2.4**（偏序与严格偏序的关系）    
(1) 设 $R$ 为集合 $A$ 上的偏序。定义 $A$ 上的关系 $R'=R\setminus ID_A$，即对任意 $x,y\in A$， $(x,y)\in R' \Longleftrightarrow (xRy\text{ 且 }x\neq y)$。则 $R'$ 为 $A$ 上的严格偏序。    
**证明**    
显然，需要证明 $R'$ 具有**反自反性**[^5]、**禁对称性**[^6]和**传递性**。    
**(i) 反自反性**    
任取 $x\in A$。根据 $R'$ 的定义，若有 $xR'x$，则必须同时满足 $xRx$ 且 $x\neq x$。由于恒有 $x=x$，故不可能满足 $x\neq x$。因此 $(x,x)\notin R'$，即 $\neg(xR'x)$。所以 $R'$ 具有反自反性。    

**(ii) 禁对称性**    
设 $xR'y$。根据 $R'$ 的定义， $xRy$ 且 $x\neq y$。若再有 $yR'x$，则同样有 $yRx$。于是 $xRy,\quad yRx$。由于 $R$ 是偏序，具有反对称性，因此 $x=y$，这与 $x\neq y$ 矛盾。故不可能同时有 $xR'y$ 和 $yR'x$。因此， $R'$ 具有禁对称性。     

**(iii)传递性**    
为了证明 $R'$ 具有传递性，需要证明：若 $xR'y$ 且 $yR'z$，则 $xR'z$。    
设 $xR'y,\quad yR'z$。根据 $R'$ 的定义， $xRy,\quad x\neq y$，并且 $yRz,\quad y\neq z$。    
下面证明 $xR'z$。    
根据 $R'$ 的定义，只需证明 $xRz$ 且 $x\neq z$。由 $R$ 的传递性， $xRz$。    
再证明 $x\neq z$。    
若 $x=z$，则有 $xRy,\quad yRx$。由 $R$ 的反对称性可知 $x=y$，这与 $x\neq y$ 矛盾。因此 $x\neq z$。    
于是 $xRz$ 且 $x\neq z$。根据 $R'$ 的定义， $xR'z$。故 $R'$ 具有传递性。    

综上， $R'$ 是 $A$ 上的严格偏序。    
 ■        

(2) 设 $R$ 为 $A$ 上的严格偏序。定义 $A$ 上的关系 $R'=R\cup ID_A$，即对任意 $x,y\in A$， $xR'y \Longleftrightarrow (xRy\text{ 或 }x=y)$。则 $R'$ 为 $A$ 上的偏序。    
**证明**     
显然，需要证明 $R'$ 具有**自反性**、**反对称性**和**传递性**。    
**(i) 自反性**    
任取 $x\in A$。由于 $(x,x)\in ID_A$，且 $ID_A\subseteq R'$，因此 $(x,x)\in R'$，即 $xR'x$。故 $R'$ 具有自反性。    

**(ii) 反对称性**     
设 $xR'y,\quad yR'x$。下面证明 $x=y$。    
若 $x\neq y$，根据 $R'$ 的定义，由于 $(x,y)\notin ID_A,\quad (y,x)\notin ID_A$，因此 $xRy,\quad yRx$。这与 $R$ 的禁对称性矛盾。因此假设 $x\neq y$ 不成立，只能有 $x=y$。故 $R'$ 具有反对称性。    

**(iii) 传递性**    
为了证明 $R'$ 具有传递性，需要证明：若 $xR'y$ 且 $yR'z$，则 $xR'z$。    
设 $xR'y,\quad yR'z$。分四种情况讨论。    
① 若 $x=y$，且 $y=z$，则 $x=z$，故 $xR'z$。    
② 若 $x=y$，且 $yRz$，则 $xRz$，故 $xR'z$。    
③ 若 $xRy$，且 $y=z$，则 $xRz$，故 $xR'z$。    
④ 若 $xRy$，且 $yRz$，则由 $R$ 的传递性可得 $xRz$，故 $xR'z$。    
综上，任意情况下都有 $xR'z$。因此， $R'$ 具有传递性。    

综上， $R'$ 是 $A$ 上的偏序。    
 ■       

**习题 2.3.1**    
**证明**    
先证必要性。    
设 $f=g$。由于两个映射相等，因此它们作为集合具有相同的元素。根据定义域的定义， $dom(f)=dom(g)$。又任取 $x\in dom(f)$，由于 $f=g$，故 $f(x)=g(x)$。因此，题目中的两个条件均成立。    

再证充分性。    
设 $dom(f)=dom(g)$，且对任意 $x\in dom(f)$，都有 $f(x)=g(x)$。根据外延公理，只需证明 $f\subseteq g$ 且 $g\subseteq f$。    

先证 $f\subseteq g$。    
任取 $(x,y)\in f$。根据定义域和值的定义， $x\in dom(f)$，且 $y=f(x)$。由 $dom(f)=dom(g)$ 可知 $x\in dom(g)$。又根据题设， $f(x)=g(x)$，因此 $y=g(x)$。根据映射值的定义， $(x,y)\in g$。故 $f\subseteq g$。    

同理可证 $g\subseteq f$。    

综上，根据外延公理， $f=g$。    
 ■

**习题 2.3.2**    
**证明**    
根据映射复合的定义，对于任意 $a\in A$，有 $(a,a)\in ID_A$，且 $(a,f(a))\in f$。因此 $(a,f(a))\in f\cdot ID_A$，从而 $f\subseteq f\cdot ID_A$。另一方面，由于 $ID_A$ 是 $A$ 上的恒等映射，若 $(x,y)\in f\cdot ID_A$，则存在 $z$ 使得 $(x,z)\in ID_A$ 且 $(z,y)\in f$。根据恒等映射的定义， $z=x$，故 $(x,y)\in f$。因此 $f\cdot ID_A\subseteq f$。综上， $f=f\cdot ID_A$。    

同理可证 $f=ID_B\cdot f$。    
 ■

**习题 2.3.3**    
**证明**    
先证 $X\subseteq f^{-1}[f[X]]$。    
任取 $x\in X$。根据像的定义， $f(x)\in f[X]$。再根据原像的定义， $x\in f^{-1}[f[X]]$。故 $X\subseteq f^{-1}[f[X]]$。    

再证 $f[f^{-1}[Y]]\subseteq Y$。    
任取 $y\in f[f^{-1}[Y]]$。根据像的定义，存在 $x\in f^{-1}[Y]$，使得 $y=f(x)$。根据原像的定义， $f(x)\in Y$，因此 $y\in Y$。故 $f[f^{-1}[Y]]\subseteq Y$。    

**例子**    
取 $A=\lbrace 1,2\rbrace$， $B=\lbrace a,b\rbrace$，并定义映射 $f:A\to B$，使得 $f(1)=a$， $f(2)=a$。    
取 $X=\lbrace 1\rbrace$，则 $f[X]=\lbrace a\rbrace$，且 $f^{-1}[f[X]]=\lbrace 1,2\rbrace$。因此 $X\subsetneq f^{-1}[f[X]]$。    
再取 $Y=\lbrace a,b\rbrace$，则 $f^{-1}[Y]=\lbrace 1,2\rbrace$，且 $f[f^{-1}[Y]]=\lbrace a\rbrace$。因此 $f[f^{-1}[Y]]\subsetneq Y$。    

综上，题目中的两个包含关系一般都不能改写为等号。    
 ■    



[^1]: 这一点当我们学到了势的三歧性后可以详细论证。

[^2]: 这种形如 (A 且 A)⟺A 的规则被称作合取运算的幂等律，下同。

[^3]: 容易扩展地得出，再前述公理体系下的集合论中，空集是任意集合的子集。

[^4]: 需要注意“先取并集再取幂集”和“先取幂集再取并集”的差别。

[^5]: 若一个关系 $R$ 满足：对于任意 $x$，都有 $x\not R x$，则称 $R$ **具有反自反性**（irreflexive）。

[^6]: 若一个关系 $R$ 满足：对于任意 $x,y$，只要 $xRy$，就有 $yRx$ 不成立，则称 $R$ **具有禁对称性**（asymmetry）。

[^7]: 若一个关系 $R$ 满足：对于任意 $x,y$，若 $xRy$ 且 $yRx$，则 $x=y$，则称 $R$ **具有反对称性**（antisymmetry）。

[^8]: 注意， $R\upharpoonright_B$ 是定义在集合 $B$ 上的关系，因此证明自反性时只需任取 $x\in B$，而不必取 $x\in A$。

