---
theme: none
title: Determinants of Bank Profitability in Kazakhstan, 2018-2025
info: Oral defence, Quantitative Methods in Finance
canvasWidth: 1920
aspectRatio: 16/9
colorSchema: light
fonts:
  provider: none
  sans: Inter
  mono: JetBrains Mono
transition: fade
drawings:
  enabled: false
mdc: true
layout: default
dark: true
speaker: 1
---

<div class="bigdollar" style="right:-110px;top:-40px;font-size:900px;color:#85BB65;opacity:0.10">$</div>

<div style="display:flex;align-items:center;gap:16px;margin-top:40px">
  <Coin :size="44" variant="gold" />
  <span class="cap">Quantitative Methods in Finance, empirical project</span>
</div>

<h1 style="font-size:88px;line-height:1.04;letter-spacing:-0.025em;margin:28px 0 30px;max-width:1450px">Determinants of Bank Profitability in Kazakhstan, 2018-2025</h1>

<div style="font-size:34px;color:#C9DCCB;max-width:1300px;line-height:1.35">What makes some banks earn more than others? Capital, bad loans and size in the nine largest banks.</div>

<div style="display:flex;gap:14px;margin-top:44px">
<BankBadge bank="Halyk Bank" :size="46" /><BankBadge bank="Kaspi Bank" :size="46" /><BankBadge bank="Bank CenterCredit" :size="46" /><BankBadge bank="Otbasy Bank" :size="46" /><BankBadge bank="ForteBank" :size="46" /><BankBadge bank="Jusan Bank" :size="46" /><BankBadge bank="Eurasian Bank" :size="46" /><BankBadge bank="Bereke Bank" :size="46" /><BankBadge bank="Bank RBK" :size="46" />
</div>

<div style="display:flex;gap:56px;margin-top:44px;font-size:28px">
<span>Aida Miramanova</span><span>Samer Belimov</span><span>Aldiyar Nurushev</span>
</div>

<div style="position:absolute;left:96px;right:96px;bottom:96px"><TitleLine /></div>

<!--
Good morning. We are Aida Miramanova, Samer Belimov and Aldiyar Nurushev.

Our project asks a simple question: why do some Kazakh banks earn much more than others?

We study the nine largest banks from 2018 to 2025. The line at the bottom is their average return on assets: it rose from 2.3 to 3.4 percent.

So the sector became more profitable. We want to know whether a bank's capital, its bad loans and its size explain who earns more.

I will start with the context.
-->

---
speaker: 1
---

# Kazakh banks earn a lot, but two banks take most of the profit

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:60px;margin-top:30px">
<div>
  <div style="display:flex;align-items:center;gap:18px"><Coin :size="64" variant="gold" /><span class="hero">70.8</span></div>
  <div class="small" style="margin-top:14px"><strong>trn KZT</strong> <span class="muted">of bank assets, end-2025</span></div>
</div>
<div>
  <div style="display:flex;align-items:center;gap:18px"><Coin :size="64" variant="green" /><span class="hero">2.7</span></div>
  <div class="small" style="margin-top:14px"><strong>trn KZT</strong> <span class="muted">net profit in 2025, up 6.6%</span></div>
</div>
<div>
  <div style="display:flex;align-items:center;gap:18px"><Coin :size="64" variant="light" /><span class="hero petrol">4.1%</span></div>
  <div class="small" style="margin-top:14px"><strong>ROA</strong> <span class="muted">profit per 100 tenge of assets; bad loans only 3.6%</span></div>
</div>
</div>

<div style="margin-top:60px"><ProfitShare /></div>

<div style="position:absolute;left:96px;right:96px;bottom:112px"><Timeline /></div>
<div class="cap" style="position:absolute;left:96px;bottom:250px">Sources: Halyk Finance (2026); National Bank of Kazakhstan (2026).</div>

<!--
This is the sector today. Banks hold 70.8 trillion tenge of assets and earned 2.7 trillion of net profit in 2025, 6.6 percent more than a year before.

ROA, return on assets, is profit per 100 tenge of assets. For the sector it is 4.1 percent, which is high, and only 3.6 percent of loans are seriously overdue.

But look at the green bar: Halyk and Kaspi alone earn about 57 percent of all profit. So the average hides very different banks.

The timeline shows the hard decade behind this: devaluation, bank closures, a big asset quality review, COVID and high rates.
-->

---
speaker: 1
---

# We test three simple ideas about what makes a bank profitable

<div class="fx" style="font-size:30px;margin-top:-6px">Research question: how do <strong>capital</strong>, <strong>bad loans</strong> and <strong>size</strong> affect the ROA of Kazakh banks?</div>

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:60px;margin-top:56px">
<div>
  <div style="display:flex;align-items:center;gap:16px"><Coin :size="72" variant="green" /><span class="hero-m">H1</span></div>
  <h2 style="margin-top:24px;font-size:36px">More capital, <span class="petrol">more profit</span></h2>
  <div class="small muted">A bank with more own money looks safer, so it borrows more cheaply.</div>
</div>
<div>
  <div style="display:flex;align-items:center;gap:16px"><Coin :size="72" variant="red" /><span class="hero-m">H2</span></div>
  <h2 style="margin-top:24px;font-size:36px">More bad loans, <span class="terra">less profit</span></h2>
  <div class="small muted">Bad loans stop paying interest and the bank must set money aside for them.</div>
</div>
<div>
  <div style="display:flex;align-items:center;gap:16px"><Coin :size="72" variant="gold" /><span class="hero-m">H3</span></div>
  <h2 style="margin-top:24px;font-size:36px">Bigger bank, <span class="petrol">more profit</span></h2>
  <div class="small muted">Large banks spread fixed costs over more business: economies of scale.</div>
</div>
</div>

<p class="cap" style="position:absolute;left:96px;bottom:108px">We also control for the economy: real GDP growth and the National Bank base rate.</p>

<!--
Our research question: how do capital, bad loans and size affect the ROA of Kazakh banks?

We test three ideas from the literature.

H1: more capital means more profit. A bank with more of its own money looks safer, so depositors and lenders accept a lower interest rate.

H2: more bad loans means less profit. These loans stop paying interest, and the bank has to set money aside to cover the losses.

H3: bigger banks earn more, because fixed costs are spread over more business.

We also take into account the economy: GDP growth and the base rate.
-->

---
speaker: 1
---

# Other countries agree that bad loans hurt; capital and size are mixed

<div style="margin-top:-4px"><StudyDots /></div>

<p class="cap" style="margin-top:4px">Each dot is one study, 18 studies in total. For example: Athanasoglou et al. 2005, 2006 (Greece, SE Europe); Flamini et al. 2009 (Africa); Dietrich &amp; Wanzenried 2009 (Switzerland); Horobet et al. 2021 (CEE); Yespergenova et al. 2023 (Kazakhstan).</p>

<div style="display:flex;gap:28px;align-items:center;margin-top:34px">
<Coin :size="60" variant="gold" />
<p style="font-size:30px;margin:0;max-width:1550px"><strong>The gap we fill:</strong> studies of Kazakhstan stop in 2020 and use few banks. We use bank-level data up to 2025.</p>
</div>

<!--
Here is what earlier research found. Each dot is one study.

Look at the bad loans row: almost all red dots, so nearly everyone finds that bad loans lower profit.

Capital and size are mixed. Capital helps in Greece, Africa and Switzerland, but not in the US. Size helps in emerging markets, less in rich ones.

The only bank-level study of Kazakhstan, by Yespergenova and co-authors, ends in 2020. That is our gap: we use data up to 2025, after the big clean-up of bad loans and the digital boom.
-->

---
speaker: 1
---

# Our data: 9 banks × 8 years = 72 observations, 86% of the sector

<div style="display:grid;grid-template-columns:800px 1fr;gap:100px;margin-top:-4px">
<div>
<PanelGrid />
<p class="cap" style="margin-top:6px">Every green square is one bank in one year. All 72 are filled: a balanced panel.</p>
</div>
<div>
<ShareBar />
<div style="margin-top:40px;font-size:29px;line-height:1.45">
<p><strong>Who is in:</strong> top 10 banks by assets in 2025 with data for all 8 years. Freedom Bank is out: no data before 2021.</p>
<p><strong>Where from:</strong> National Bank statistics, published in Halyk Finance monthly reviews; GDP from the Bureau of National Statistics.</p>
</div>
<p class="cap" style="margin-top:14px">Caveat: 2021-22 balances from the nearest available reviews (end-Jan 2022, end-Feb 2023); 2023 equity and NPL at end-November.</p>
</div>
</div>

<!--
Our data: nine banks, each observed for eight years, from 2018 to 2025. That gives 72 observations. Together these banks hold 86 percent of all sector assets.

On the left, every green square is one bank in one year. All squares are filled, so we have what is called a balanced panel.

We took the top ten banks of 2025 that have data for all eight years. Freedom Bank drops out because it has no data before 2021.

The numbers come from the National Bank, through Halyk Finance reviews.

Now Samer will explain the variables and methods.
-->

---
speaker: 2
---

# Each variable is a simple ratio that anyone can compute

<table class="t" style="font-size:28px;margin-top:-10px">
<thead><tr><th>Name</th><th>What it measures, in plain words</th><th>How we compute it</th><th class="n">Idea</th></tr></thead>
<tbody>
<tr><td><strong class="petrol">ROA</strong></td><td>Profit per 100 tenge of assets <span class="muted">(what we explain)</span></td><td>net profit / average assets</td><td class="n"></td></tr>
<tr><td><strong>EQTA</strong></td><td>How much of the bank is its own money</td><td>equity / assets × 100</td><td class="n petrol"><strong>↑ ROA</strong></td></tr>
<tr><td><strong>NPL</strong></td><td>Share of loans overdue 90+ days</td><td>bad loans / all loans</td><td class="n terra"><strong>↓ ROA</strong></td></tr>
<tr><td><strong>SIZE</strong></td><td>How big the bank is</td><td>ln(total assets)</td><td class="n petrol"><strong>↑ ROA</strong></td></tr>
<tr><td><strong>GDP, RATE</strong></td><td>State of the economy, same for all banks</td><td>GDP growth; NBK base rate</td><td class="n muted">control</td></tr>
</tbody>
</table>

<div class="fx" style="margin-top:44px">

$$
\text{ROA}=\beta_0+{\color{#1F6B3A}\beta_1}\,\text{EQTA}+{\color{#C0392B}\beta_2}\,\text{NPL}+{\color{#1F6B3A}\beta_3}\,\text{SIZE}+\beta_4\,\text{GDP}+\beta_5\,\text{RATE}+\varepsilon
$$

</div>
<dl class="ex">
<dt class="m">What it means</dt><dd>Each β says how much ROA changes when that variable grows by one, with the others held fixed. ε is everything we do not measure.</dd>
<dt class="w">Why logs for size</dt><dd>Halyk is 7× bigger than RBK. A log turns "how many tenge" into "how many percent bigger".</dd>
</dl>

<!--
Each variable is a simple ratio.

ROA is what we explain: profit per 100 tenge of assets. EQTA shows how much of the bank is financed by its own money. NPL is the share of loans that are more than 90 days late. SIZE is the logarithm of assets. GDP and the base rate describe the economy.

The equation below is our model. Each beta tells how much ROA moves when one variable grows by one unit, keeping the others fixed. The model estimates these betas for us.

We use a log for size because Halyk is seven times bigger than RBK, and a log compares banks in percent.
-->

---
speaker: 2
---

# The sector tripled and cleaned up, but banks stay very different

<div style="display:grid;grid-template-columns:520px 1fr;gap:70px;margin-top:-6px">
<div><TrendSmallMultiples /></div>
<div>
<RoaHeatmap />
<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:30px;margin-top:14px;font-size:22px;line-height:1.35">
<div><strong class="petrol">Kaspi above 6% every year</strong><br><span class="muted">payments and marketplace model</span></div>
<div><strong>Jusan: 38%+ bad loans</strong><br><span class="muted">in 2019-20, yet ROA 2.3-2.8%</span></div>
<div><strong class="terra">Bereke −4.4% in 2022</strong><br><span class="muted">sanctions on former parent Sberbank</span></div>
</div>
</div>
</div>

<!--
On the left are the averages. Assets of our nine banks tripled, from 20 to 60.6 trillion tenge. Average ROA rose from 2.3 to 3.4 percent. Bad loans fell from about 10 percent to 4 in one year, 2021, after the asset quality review. And banks added capital.

On the right is ROA for each bank and year; darker green means more profit. Read along a row: the colour hardly changes. Read down a column: it changes a lot.

Kaspi is above 6 percent every year. Bereke lost money in 2022 after sanctions. So each bank keeps its own level, and our model must allow for that.
-->

---
speaker: 2
---

# Size moves most with profit, and our variables do not overlap

<div style="display:grid;grid-template-columns:640px 1fr;gap:100px;margin-top:-4px">
<div>
<CorrMatrix />
<p class="cap" style="margin-top:4px">Correlation r: from −1 (opposite) to +1 (together). Stars: *** very reliable, * weakly reliable.</p>
</div>
<div>
<p style="font-size:28px;margin:0 0 26px"><strong>ROA and SIZE: r = 0.48***</strong>, the strongest link. Capital is weak (0.23*), bad loans almost zero (−0.11).</p>
<div class="fx" style="padding:14px 26px">

$$\text{VIF}_j=\frac{1}{1-R^2_j}$$

</div>
<dl class="ex" style="margin-top:14px">
<dt class="m">What it means</dt><dd>How much one variable can be guessed from the others. 1 = not at all; above 10 = a problem.</dd>
<dt class="w">Why we use it</dt><dd>If variables copy each other, the model cannot tell their effects apart.</dd>
<dt class="r">What it gave us</dt><dd class="r">All VIF between 1.23 and 1.68. No problem.</dd>
</dl>
</div>
</div>

<!--
Before the regression we look at simple correlations. r goes from minus one to plus one; plus means the two move together.

Size has the strongest link with ROA, 0.48, and three stars mean this is very unlikely to be chance. Capital is weak, and bad loans are almost unrelated to ROA.

But correlation looks at one pair at a time. A regression looks at all variables together, so first we check that they do not copy each other. That is the VIF. All values are below 2, far from the danger level of 10. So we can trust the regression.
-->

---
speaker: 2
---

# Regression draws the best line, and we count each bank only once

<div style="display:grid;grid-template-columns:1fr 1fr;gap:80px;margin-top:-6px">
<div>
<h2 class="petrol">Step 1. Ordinary least squares (OLS)</h2>
<div class="fx" style="padding:14px 26px">

$$\min_{\beta}\ \sum\big(\text{ROA}_{\text{actual}}-\text{ROA}_{\text{predicted}}\big)^2$$

</div>
<dl class="ex" style="margin-top:14px">
<dt class="m">What it means</dt><dd>Choose the β that make prediction errors as small as possible.</dd>
<dt class="w">Why</dt><dd>It is the standard way to fit a line through data.</dd>
</dl>
<div style="margin-top:16px"><OlsMini /></div>
<pre class="code-plain" v-pre style="font-size:23px;margin-top:10px"><span class="c"># the same in one line of Python</span>
b = np.linalg.inv(X.T @ X) @ X.T @ y</pre>
</div>
<div>
<h2 class="gold">Step 2. Is the effect real? p-value</h2>
<p style="font-size:29px;margin:8px 0 18px">p = chance of getting such a β if the true effect were zero. <strong>p &lt; 0.10</strong>: we call it significant.</p>
<h2 class="gold" style="margin-top:48px">Step 3. Clustered errors</h2>
<p style="font-size:29px;margin:8px 0 18px">One bank seen 8 times is not 8 independent facts. Clustering by bank makes the test honest.</p>
<table class="t" style="font-size:30px">
<thead><tr><th>p-value of SIZE</th><th class="n">usual</th><th class="n">clustered</th></tr></thead>
<tbody><tr><td>result</td><td class="n">0.000</td><td class="n"><strong class="petrol">0.071</strong></td></tr></tbody>
</table>
</div>
</div>

<!--
Now the method. Step one is ordinary least squares. It chooses the betas so that the gap between actual and predicted ROA, squared and summed, is as small as possible. In Python that is one line of matrix algebra, which we wrote ourselves.

Step two: is an effect real or just noise? The p-value is the chance of seeing such a coefficient if the true effect were zero. Below 0.10, we call it significant.

Step three: one bank seen eight times is not eight independent facts. Clustered standard errors fix that. It is stricter: for size, p goes from 0.000 to 0.071.
-->

---
speaker: 2
---

# Fixed effects give every bank its own starting level

<div style="display:grid;grid-template-columns:900px 1fr;gap:80px;margin-top:-6px">
<div>
<ParallelLinesDiagram />
<p class="cap" style="margin-top:4px">Illustration, not real data.</p>
</div>
<div>
<div class="fx" style="padding:14px 26px">

$$\text{ROA}_{it}={\color{#C99A2E}\alpha_i}+\beta_1\text{EQTA}_{it}+\dots$$

</div>
<dl class="ex" style="margin-top:16px">
<dt class="m">What it means</dt><dd>α<sub>i</sub> is bank i's own level of ROA (its business model, owner). β now shows what happens when <em>the same bank</em> changes.</dd>
<dt class="w">Why we use it</dt><dd>Kaspi earns more every year for reasons we cannot measure. Without α<sub>i</sub> those reasons pollute the β.</dd>
<dt class="r">What it gave us</dt><dd class="r">F-test = 16.32, p ≈ 0: the banks really differ. R² rises from 0.27 to 0.77.</dd>
</dl>
</div>
</div>

<!--
Remember the heat map: each bank keeps its own level. Fixed effects build this into the model. On the left, one line for all banks. On the right, every bank gets its own starting level, alpha i, but the slope is shared.

Now the slope answers a cleaner question: when the same bank adds capital, what happens to its own ROA?

Is this needed? The F-test compares the two models. F is 16.32 with a p-value close to zero, so the banks really differ, and fixed effects are the right choice. The model now explains 77 percent of ROA instead of 27.

Now Aldiyar will present the results.
-->

---
speaker: 3
---

# Results: size matters in every model, capital matters within each bank

<table class="t" style="font-size:28px;margin-top:-10px">
<thead><tr><th style="width:26%">Effect on ROA</th><th class="n">(1) One line for all</th><th class="n">(2) Fixed effects</th><th class="n">(3) Without 3 outliers</th></tr></thead>
<tbody>
<tr><td><strong>EQTA</strong> capital</td><td class="n">0.087 <span class="se">(0.055)</span></td><td class="n sig" style="background:var(--pale)">0.183*** <span class="se">(0.052)</span></td><td class="n">0.072 <span class="se">(0.049)</span></td></tr>
<tr><td><strong>NPL</strong> bad loans</td><td class="n">−0.013 <span class="se">(0.021)</span></td><td class="n">−0.023 <span class="se">(0.026)</span></td><td class="n">0.052 <span class="se">(0.099)</span></td></tr>
<tr><td><strong>SIZE</strong> ln(assets)</td><td class="n sig" style="background:var(--pale)">1.521* <span class="se">(0.729)</span></td><td class="n sig" style="background:var(--pale)">1.720* <span class="se">(0.909)</span></td><td class="n sig" style="background:var(--pale)">1.392* <span class="se">(0.710)</span></td></tr>
<tr><td><strong>GDP</strong> growth</td><td class="n">−0.002 <span class="se">(0.059)</span></td><td class="n">−0.020 <span class="se">(0.073)</span></td><td class="n">−0.033 <span class="se">(0.037)</span></td></tr>
<tr class="sep"><td><strong>RATE</strong> base rate</td><td class="n">−0.064 <span class="se">(0.129)</span></td><td class="n">−0.097 <span class="se">(0.138)</span></td><td class="n">0.004 <span class="se">(0.093)</span></td></tr>
<tr><td>Observations</td><td class="n">72</td><td class="n">72</td><td class="n">69</td></tr>
<tr><td>R², share of ROA explained</td><td class="n">0.266</td><td class="n">0.774</td><td class="n">0.259</td></tr>
</tbody>
</table>

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:40px;margin-top:30px;font-size:24px;line-height:1.35">
<div><strong>Number</strong> <span class="muted">= effect on ROA, p.p.</span></div>
<div><strong>(Brackets)</strong> <span class="muted">= uncertainty (standard error)</span></div>
<div><strong class="petrol">Green, stars</strong> <span class="muted">= significant: * p&lt;0.10, *** p&lt;0.01</span></div>
</div>

<!--
Here are the main results. How to read the table: the number is the effect on ROA, the bracket shows how uncertain it is, and green cells with stars are significant.

Column one draws one line for all banks: only size is significant.

Column two is the fixed effects model, our preferred one. Capital becomes strongly significant, 0.183 with three stars, and size stays positive.

Column three removes three extreme observations: almost nothing changes.

Bad loans, GDP and the base rate are never significant. With fixed effects the model explains 77 percent of the differences in ROA.
-->

---
speaker: 3
---

# What the numbers mean in tenge

<div style="display:grid;grid-template-columns:800px 1fr;gap:90px;margin-top:-6px">
<div>
  <div style="display:flex;align-items:center;gap:20px"><Coin :size="62" variant="gold" /><span class="hero-m petrol">+1.05 p.p.</span></div>
  <div class="small" style="margin:10px 0 6px">ROA of a bank <strong>twice as large</strong>.</div>
  <div class="cap">Why: SIZE is a log, so 1.52 × ln 2 = 1.52 × 0.69 = 1.05. For +10% assets: +0.15 p.p.</div>
  <div style="display:flex;align-items:center;gap:20px;margin-top:40px"><Coin :size="62" variant="green" /><span class="hero-m petrol">+0.18 p.p.</span></div>
  <div class="small" style="margin:10px 0 6px">ROA when a bank raises its own capital ratio by 1 point.</div>
  <div class="cap">Fixed effects model, p = 0.008.</div>
  <div style="display:flex;align-items:center;gap:20px;margin-top:40px"><BankBadge bank="Kaspi Bank" :size="62" /><span class="hero-m petrol">+4.98 p.p.</span></div>
  <div class="small" style="margin:10px 0 6px">Kaspi's own level above Bank CenterCredit, p &lt; 0.001.</div>
</div>
<div>
<h2 style="margin-bottom:0">Each bank's own level vs Bank CenterCredit</h2>
<InterceptBars />
</div>
</div>

<!--
What do these numbers mean in practice?

Size is in logs. Multiply 1.52 by the log of two and you get 1.05: a bank twice as large earns about one more tenge of profit per 100 tenge of assets.

Capital: when a bank raises its own capital ratio by one point, its ROA rises by 0.18 points.

And on the right are the banks' own levels. Kaspi is almost five points above the base bank, and this is highly significant. The others are close to zero. Kaspi's payments business earns money that capital and size do not explain.
-->

---
speaker: 3
---

# The results hold when we remove outliers and year shocks

<div style="display:grid;grid-template-columns:880px 1fr;gap:90px;margin-top:-10px">
<div>
<ResidualPlot />
<p class="cap" style="margin-top:2px">Residual = actual ROA minus predicted ROA, model (1).</p>
</div>
<div style="font-size:29px;line-height:1.4">
  <div style="padding-bottom:24px;border-bottom:1px solid var(--rule)">
    <span class="tag ok">passed</span> <strong>Breusch-Pagan, p = 0.76</strong><br><span class="muted">Errors are equally spread for all banks.</span>
  </div>
  <div style="padding:24px 0;border-bottom:1px solid var(--rule)">
    <span class="tag weak">explained</span> <strong>Jarque-Bera, p &lt; 0.001</strong><br><span class="muted">Errors are not bell-shaped because of Kaspi and Bereke 2022, which fixed effects absorb.</span>
  </div>
  <div style="padding:24px 0;border-bottom:1px solid var(--rule)">
    <span class="tag ok">passed</span> <strong>Without 3 extreme points</strong><br><span class="muted">SIZE stays at 1.39, p = 0.085.</span>
  </div>
  <div style="padding-top:24px">
    <span class="tag ok">passed</span> <strong>Year effects added</strong><br><span class="muted">Effects get stronger: SIZE 2.38 (p = 0.037), EQTA 0.25 (p = 0.001).</span>
  </div>
</div>
</div>

<!--
Can we trust the results? We ran four checks.

The plot shows prediction errors. Breusch-Pagan checks whether errors are bigger for some banks: they are not.

Jarque-Bera says the errors are not bell-shaped. The plot shows why: all eight Kaspi points are above zero, and Bereke 2022 is far below. That is exactly the bank effect that fixed effects absorb.

Removing the three most extreme points changes almost nothing.

Finally, assets tripled over time, so maybe size just reflects the years. We added year effects, and both size and capital became even stronger.
-->

---
speaker: 3
---

# Verdict: capital and size help, bad loans do not explain profit

<div style="margin-top:6px;font-size:33px">
<div style="display:grid;grid-template-columns:100px 420px 320px 1fr;gap:30px;align-items:center;padding:32px 0;border-top:3px solid var(--ink);border-bottom:1px solid var(--rule)">
  <Coin :size="80" variant="green" /><strong>H1 More capital, more profit</strong><span><span class="tag ok" style="font-size:24px">Supported</span></span><span class="muted" style="font-size:28px">Within each bank: +0.18 p.p. ROA per point of capital, p = 0.008.</span>
</div>
<div style="display:grid;grid-template-columns:100px 420px 320px 1fr;gap:30px;align-items:center;padding:32px 0;border-bottom:1px solid var(--rule)">
  <Coin :size="80" variant="red" /><strong>H2 More bad loans, less profit</strong><span><span class="tag no" style="font-size:24px">Not supported</span></span><span class="muted" style="font-size:28px">Never significant. Old bad loans were already written off after the 2019 review.</span>
</div>
<div style="display:grid;grid-template-columns:100px 420px 320px 1fr;gap:30px;align-items:center;padding:32px 0;border-bottom:1px solid var(--rule)">
  <Coin :size="80" variant="gold" /><strong>H3 Bigger bank, more profit</strong><span><span class="tag weak" style="font-size:24px">Weakly supported</span></span><span class="muted" style="font-size:28px">Positive in every model, p = 0.071 to 0.095; p = 0.037 with year effects.</span>
</div>
</div>

<p style="font-size:48px;font-weight:600;line-height:1.25;margin:80px 0 0;max-width:1700px">Profit in Kazakh banking is mostly <span class="petrol">a bank-specific story</span>.<br>Bigger and better-capitalised banks earn more.</p>

<!--
So, our three hypotheses.

H1, capital: supported. When a bank increases its capital, its ROA rises.

H2, bad loans: not supported. This surprised us, but the earlier Kazakh study found the same. Most old bad loans were provisioned or written off around the 2019 review, so they no longer hit current profit. Jusan had 38 percent bad loans and still earned money.

H3, size: weakly supported. It is positive in every model, but significant only at ten percent, and at five percent with year effects.

The main message: profit is mostly a bank-specific story.
-->

---
speaker: 3
dark: true
---

<div class="bigdollar" style="right:-60px;top:60px;font-size:760px;color:#85BB65;opacity:0.08">$</div>

# What we learned

<div style="display:grid;grid-template-columns:1fr 1fr;gap:90px;margin-top:6px;font-size:27px;line-height:1.4">
<div>
<h2 style="color:var(--money)">Takeaways</h2>
<p>More capital does not cost banks profit, so stricter capital rules need not hurt returns.</p>
<p>Size and the business model (Kaspi) matter more than the economy.</p>
</div>
<div>
<h2 class="gold">Limits and next steps</h2>
<p>Only 72 observations; some 2021-23 balances are proxies; no data on costs or fees.</p>
<p>Profit also raises capital, so we show links, not proof of cause. Next: more banks, quarterly data.</p>
</div>
</div>

<div style="position:absolute;left:96px;right:96px;bottom:120px;display:flex;justify-content:space-between;align-items:flex-end">
<div style="font-size:84px;font-weight:300;letter-spacing:-0.02em;line-height:1">Thank you. <span style="color:var(--money)">Questions?</span></div>
<div style="text-align:right;font-size:24px;line-height:1.6;color:#C9DCCB">Aida Miramanova<br>Samer Belimov<br>Aldiyar Nurushev</div>
</div>

<!--
To conclude.

First, more capital does not cost banks profit. For the regulator this means stricter capital rules need not hurt returns.

Second, size and a bank's own business model, like Kaspi's, matter more than the general economy.

Our limits: only 72 observations, some balance figures are approximations, and we had no data on costs or fees. Also, profit itself raises capital, so we show links, not proof of cause.

Next steps would be more banks and quarterly data.

Thank you for your attention. We are happy to answer your questions.
-->
