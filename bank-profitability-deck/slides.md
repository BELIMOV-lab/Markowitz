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

<div class="cap" style="margin-top:40px">Quantitative Methods in Finance, empirical project</div>

<h1 style="font-size:84px;line-height:1.05;letter-spacing:-0.025em;margin:28px 0 30px;max-width:1500px">Determinants of Bank Profitability in Kazakhstan, 2018-2025</h1>

<div style="font-size:32px;color:#C9CDCF;max-width:1300px;line-height:1.35">Capital, credit risk and size: evidence from the nine largest second-tier banks</div>

<div style="margin-top:64px"><SpeakerNames /></div>
<div class="cap" style="margin-top:14px">[University], [defence date]</div>

<div style="position:absolute;left:96px;right:96px;bottom:96px"><TitleLine /></div>

<!--
Good morning. Our project asks a simple question: what makes some Kazakh banks more profitable than others?

We look at the nine largest second-tier banks from 2018 to 2025.

The thin line at the bottom is the average return on assets of these nine banks. It went from 2.3 percent to 3.4 percent, so the sector as a whole became more profitable.

The real question is whether capital, bad loans and size can tell us who earns more and who earns less.

Let me start with the context.
-->

---
speaker: 1
---

# Kazakh banks are highly profitable, but the profit is concentrated

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:64px;margin-top:40px">
<div>
  <div class="hero">70.8<span class="unit">trn KZT</span></div>
  <div class="small muted" style="margin-top:18px">sector assets, end-2025</div>
</div>
<div>
  <div class="hero">2.7<span class="unit">trn KZT</span></div>
  <div class="small muted" style="margin-top:18px">net profit in 2025, up 6.6% y/y</div>
</div>
<div>
  <div class="hero petrol">4.1%</div>
  <div class="small muted" style="margin-top:18px">return on average assets; NPL90+ only 3.6%</div>
</div>
</div>

<p style="margin-top:72px;font-size:32px;max-width:1300px">Halyk and Kaspi alone earn about <strong>57%</strong> of sector profit, so the average hides very different banks.</p>
<p class="cap">Sources: Halyk Finance (2026); National Bank of Kazakhstan (2026).</p>

<div style="position:absolute;left:96px;right:96px;bottom:120px"><Timeline /></div>

<!--
This is the sector today. Total assets are 70.8 trillion tenge. Net profit in 2025 was 2.7 trillion, up 6.6 percent on the year before. Return on average assets is 4.1 percent, and only 3.6 percent of loans are more than ninety days overdue.

That looks very healthy. But Halyk and Kaspi together earn about 57 percent of all profit, so the average mixes very different banks.

The timeline shows the rough decade behind this: devaluation, bank exits, the 2019 asset quality review, COVID and high rates.

So, what exactly do we ask?
-->

---
speaker: 1
---

# We test three hypotheses about what drives ROA

<p style="font-size:34px;max-width:1450px;margin-top:-8px;line-height:1.3">How do capitalisation, credit risk and size affect the ROA of Kazakh second-tier banks?</p>

<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:64px;margin-top:150px">
<div class="rule-t" style="border-top:3px solid var(--ink)">
  <div class="hero-m">H1</div>
  <h2 style="margin-top:30px;font-size:36px">Equity / assets <span class="petrol">raises</span> ROA</h2>
  <div class="small muted">Safer banks borrow more cheaply.</div>
</div>
<div class="rule-t" style="border-top:3px solid var(--ink)">
  <div class="hero-m">H2</div>
  <h2 style="margin-top:30px;font-size:36px">Bad loans <span class="terra">lower</span> ROA</h2>
  <div class="small muted">Provisions and lost interest.</div>
</div>
<div class="rule-t" style="border-top:3px solid var(--ink)">
  <div class="hero-m">H3</div>
  <h2 style="margin-top:30px;font-size:36px">Larger banks earn <span class="petrol">more</span></h2>
  <div class="small muted">Economies of scale.</div>
</div>
</div>

<p class="cap" style="position:absolute;left:96px;bottom:110px">Controls: real GDP growth and the NBK base rate.</p>

<!--
Our research question: how do capitalisation, credit risk and size affect the return on assets of Kazakh banks?

From the literature we take three hypotheses.

H1: more equity relative to assets goes with higher ROA, because a safer bank pays less for its funding.

H2: more bad loans means lower ROA. The bank has to provision for them, and they stop paying interest.

H3: bigger banks earn more, thanks to economies of scale.

GDP growth and the base rate enter as controls. What does earlier research say?
-->

---
speaker: 1
---

# Credit risk looks the same everywhere; capital and size depend on the market

<table class="t" style="font-size:23px;margin-top:-6px">
<thead><tr><th style="width:12%"></th><th style="width:33%">Positive effect on profitability</th><th style="width:33%">Negative effect</th><th>Not significant</th></tr></thead>
<tbody>
<tr><td><strong>Capital</strong></td><td>Athanasoglou 2005, 2006; Flamini 2009; Dietrich &amp; Wanzenried 2009; <strong>Yespergenova 2023 (KZ)</strong></td><td>Saona 2011; Chronopoulos 2013; Kalogeridis 2016; Horobet 2021</td><td>Ercegovac 2020</td></tr>
<tr><td><strong>Credit risk</strong></td><td class="muted">none</td><td class="petrol">Athanasoglou 2005, 2006; Ercegovac 2020; Horobet 2021; Ozili 2021; Xu 2019</td><td>Dietrich &amp; Wanzenried 2009; <strong>Yespergenova 2023 (KZ)</strong></td></tr>
<tr><td><strong>Size</strong></td><td>Athanasoglou 2006; Flamini 2009; Hasanov 2018</td><td>Saona 2011; Dietrich &amp; Wanzenried 2009 (large banks)</td><td>Athanasoglou 2005; Ercegovac 2020</td></tr>
<tr><td><strong>Macro</strong></td><td>GDP growth: Albertazzi &amp; Gambacorta 2006; Sinițîn &amp; Socol 2020. Short rates: Borio 2015</td><td>Short rates in emerging markets: Kohlscheen 2018</td><td></td></tr>
</tbody>
</table>

<p style="margin-top:44px;font-size:28px;max-width:1500px"><strong>Our gap.</strong> The Kazakh evidence stops in 2020 and uses aggregate data or small samples. We use bank-level data for 2018-2025.</p>

<!--
This table sums up eighteen studies.

Credit risk is the most consistent row: almost everybody finds a negative effect on profit.

Capital and size are mixed. Capital is positive in Greece, Africa and Switzerland, but negative in the US and Southern Europe. Size helps in emerging markets and often not in mature ones.

The only bank-level study of Kazakhstan, by Yespergenova and co-authors, ends in 2020. That is our gap: we use bank-level data up to 2025, after the clean-up and the digital boom.

Here is our data.
-->

---
speaker: 1
---

# 9 banks × 8 years = 72 observations, covering 86% of the sector

<div style="display:grid;grid-template-columns:640px 1fr;gap:110px;margin-top:20px">
<div>
<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:40px;row-gap:14px;font-size:28px">
<span>Halyk Bank</span><span>Jusan Bank</span>
<span>Kaspi Bank</span><span>Eurasian Bank</span>
<span>Bank CenterCredit</span><span>Bereke Bank</span>
<span>Otbasy Bank</span><span>Bank RBK</span>
<span>ForteBank</span><span></span>
</div>
<p class="cap" style="margin-top:28px">Jusan is Alatau City Bank since 2025; Bereke was Sberbank Kazakhstan.</p>
</div>
<div>
<ShareBar />
<p class="small" style="margin-top:34px">Top 10 by assets in 2025, with all eight years of data. Freedom Bank is out: no data before 2021.</p>
<p class="cap" style="margin-top:22px">Sources: Halyk Finance reviews of NBK statistics; Bureau of National Statistics; NBK.</p>
</div>
</div>

<p class="cap" style="position:absolute;left:96px;right:96px;bottom:104px">Caveat: 2021-22 balances from the nearest reviews (end-Jan 2022, end-Feb 2023); 2023 equity and NPL at end-November; restated figures use the latest value.</p>

<!--
The sample is nine banks observed for eight years, so 72 bank-years. Together they hold 60.6 of the sector's 70.8 trillion tenge, which is 86 percent.

The rule was simple: top ten by assets in 2025, with data for all eight years. Freedom Bank drops out because our sources do not cover it before 2021.

This is a balanced panel: every bank appears in every year.

Keep in mind: 72 observations are not 72 independent pieces of information. A bank seen eight times looks a lot like itself. We come back to this on slide ten.
-->

---
speaker: 2
---

# Every variable is a simple ratio from public bank statistics

<table class="t" style="font-size:26px;margin-top:-10px">
<thead><tr><th>Variable</th><th>How it is built</th><th>Role</th><th class="n">Expected sign</th></tr></thead>
<tbody>
<tr><td><strong>ROA</strong></td><td>net profit / average total assets, %</td><td>dependent</td><td class="n"></td></tr>
<tr><td><strong>EQTA</strong></td><td>equity / total assets × 100, year-end</td><td>H1</td><td class="n">+</td></tr>
<tr><td><strong>NPL</strong></td><td>loans 90+ days overdue / gross loans, %</td><td>H2</td><td class="n">−</td></tr>
<tr><td><strong>SIZE</strong></td><td>ln(total assets, bn KZT), year-end</td><td>H3</td><td class="n">+</td></tr>
<tr><td><strong>GDP</strong></td><td>real GDP growth, %</td><td>control</td><td class="n">+</td></tr>
<tr><td><strong>RATE</strong></td><td>NBK base rate at year-end, %</td><td>control</td><td class="n">+ or −</td></tr>
</tbody>
</table>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:80px;margin-top:34px">
<div>
<h2>Why ROA, not ROE?</h2>
<div class="small muted">ROE = ROA × assets / equity, so ROE moves mechanically with leverage, which is our EQTA.</div>
</div>
<div>
<h2>Why ln(assets)?</h2>
<div class="small muted">Halyk is over 7× the size of RBK. In logs the coefficient reads as the effect of % growth.</div>
</div>
</div>

<div style="margin-top:34px;font-size:30px">

$$
\text{ROA}_{it}=\beta_0+\beta_1\,\text{EQTA}_{it}+\beta_2\,\text{NPL}_{it}+\beta_3\,\text{SIZE}_{it}+\beta_4\,\text{GDP}_{t}+\beta_5\,\text{RATE}_{t}+\varepsilon_{it}
$$

</div>
<p class="cap" style="margin-top:8px">i = bank 1 to 9, t = 2018 to 2025</p>

<!--
Every variable is a simple ratio. ROA is net profit over average assets. EQTA is equity over assets. NPL is the share of loans more than ninety days overdue. SIZE is the log of total assets.

Why ROA and not ROE? Because ROE equals ROA times assets over equity, so it would move mechanically with EQTA, one of our regressors.

Why logs? Halyk is more than seven times bigger than RBK. In logs, the coefficient tells us what percentage growth in assets does.

Below is the model we estimate. What does the data look like?
-->

---
speaker: 2
---

# The sector tripled, cleaned up its loans and added capital

<div style="display:grid;grid-template-columns:1fr 520px;gap:70px;margin-top:10px">
<div>
<TrendSmallMultiples />
<p class="cap" style="margin-top:22px">Total assets of the nine banks: 20.0 trn KZT in 2018, 60.6 trn in 2025.</p>
</div>
<div>
<table class="t" style="font-size:23px">
<thead><tr><th>N = 72</th><th class="n">mean</th><th class="n">sd</th><th class="n">min</th><th class="n">max</th></tr></thead>
<tbody>
<tr><td>ROA</td><td class="n">3.17</td><td class="n">2.35</td><td class="n">−4.40</td><td class="n">10.00</td></tr>
<tr><td>EQTA</td><td class="n">12.54</td><td class="n">4.74</td><td class="n">6.71</td><td class="n">29.71</td></tr>
<tr><td>NPL</td><td class="n">6.00</td><td class="n">6.70</td><td class="n">0.10</td><td class="n">44.10</td></tr>
<tr><td>SIZE</td><td class="n">8.00</td><td class="n">0.76</td><td class="n">6.38</td><td class="n">9.92</td></tr>
<tr><td>GDP</td><td class="n">3.77</td><td class="n">2.55</td><td class="n">−2.50</td><td class="n">6.50</td></tr>
<tr><td>RATE</td><td class="n">12.88</td><td class="n">3.67</td><td class="n">9.00</td><td class="n">18.00</td></tr>
</tbody>
</table>
<p class="cap" style="margin-top:16px">NPL max of 44.1% is Jusan Bank in 2020: legacy loans from Tsesnabank.</p>
</div>
</div>

<!--
Three trends here.

First, the nine banks tripled their assets, from 20 to 60.6 trillion tenge.

Second, the highlighted line: average NPL fell from 10 percent to about 4 in a single year, 2021. That is the asset quality review and the write-offs that followed it.

Third, equity ratios rose to 14.5 percent by 2025.

On the right are the descriptive statistics. Notice the NPL maximum of 44.1 percent. That is Jusan Bank, which inherited bad loans from Tsesnabank.

Averages hide a lot, so let's look bank by bank.
-->

---
speaker: 2
---

# Differences between banks are bigger than changes over time

<div style="display:grid;grid-template-columns:1080px 1fr;gap:64px;margin-top:-6px">
<div><RoaHeatmap /></div>
<div style="position:relative">
  <div style="position:absolute;top:44px">
    <h2 class="petrol" style="margin-bottom:4px">Kaspi above 6% every year</h2>
    <div class="cap">Payments and marketplace model</div>
  </div>
  <div style="position:absolute;top:248px">
    <h2 style="margin-bottom:4px">Jusan: NPL over 38% in 2019-20</h2>
    <div class="cap">yet ROA of 2.3-2.8% in those years</div>
  </div>
  <div style="position:absolute;top:556px">
    <h2 class="terra" style="margin-bottom:4px">Bereke −4.4% in 2022</h2>
    <div class="cap">Sanctions on its former parent, Sberbank</div>
  </div>
</div>
</div>

<p class="cap" style="margin-top:10px">ROA, %. Banks sorted by average ROA.</p>

<!--
Each row is a bank, each column a year. Darker means more profitable.

Read along a row and the colour barely changes. Read down a column and it changes a lot.

Kaspi is above 6 percent in every single year, thanks to its payments model. Bereke lost 4.4 percent in 2022, after sanctions hit its former parent, Sberbank. And Jusan had over 38 percent bad loans in 2019 and 2020, yet still earned 2.3 to 2.8 percent.

Each bank has its own persistent level. That is why we need fixed effects.
-->

---
speaker: 2
---

# Size is the only strong correlate of ROA, and the regressors barely overlap

<div style="display:grid;grid-template-columns:660px 1fr;gap:130px;margin-top:-4px">
<div>
<CorrMatrix />
<p class="cap" style="margin-top:4px">Pearson r, N = 72. * p&lt;0.10, ** p&lt;0.05, *** p&lt;0.01</p>
</div>
<div>
<h2>Variance inflation factors</h2>
<VifBars />
<div style="display:grid;grid-template-columns:1fr 1.25fr;gap:40px;margin-top:20px;font-size:24px">
<div>

$t=r\sqrt{\dfrac{N-2}{1-r^2}}$

<p class="cap">correlation test, 70 df</p>
</div>
<div>

$\text{VIF}_j=\dfrac{1}{1-R^2_j}$

<p class="cap">R²<sub>j</sub> from regressing x<sub>j</sub> on the other regressors</p>
</div>
</div>
</div>
</div>

<!--
Correlations first. Size has the strongest link with ROA: 0.48, significant at one percent. Equity is weak at 0.23, and NPL is close to zero.

Each correlation is tested with the t statistic shown on the right, with 70 degrees of freedom.

But a correlation is not a ceteris paribus effect, so we need a regression.

Before that, we check multicollinearity. A VIF tells you how many times a coefficient's variance is inflated by its overlap with the other regressors. All values are below 2, far from the usual limit of 10.

Now the method.
-->

---
speaker: 2
---

# Pooled OLS fits one line for all banks, with honest standard errors

<div style="display:grid;grid-template-columns:0.9fr 1fr 1.55fr;gap:56px;margin-top:10px;font-size:29px">
<div class="rule-t" style="border-top:3px solid var(--ink)">
<h3>1 Coefficients</h3>

$$b=(X'X)^{-1}X'y$$

<p class="cap" style="margin-top:14px">y: 72 ROA values. X: 72 × 6, a column of ones plus 5 regressors.</p>
</div>
<div class="rule-t" style="border-top:3px solid var(--ink)">
<h3>2 Tests</h3>

$$t=\frac{b}{SE(b)},\quad H_0:\beta=0$$

<div style="margin-top:12px">

$$F=\frac{R^2/k}{(1-R^2)/(N-k-1)}$$

</div>
</div>
<div class="rule-t" style="border-top:3px solid var(--petrol)">
<h3 class="petrol">3 Clustered standard errors</h3>

$$V=(X'X)^{-1}\Big[\sum_{g}X_g'e_g\,e_g'X_g\Big](X'X)^{-1}\times\frac{G}{G-1}\times\frac{N-1}{N-k}$$

<p class="cap" style="margin-top:14px">p-values from t with G − 1 = 8 df (Cameron &amp; Miller, 2015)</p>
</div>
</div>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:56px;margin-top:150px;align-items:end">
<p style="font-size:46px;font-weight:500;line-height:1.2;margin:0">One bank seen 8 times is not<br>8 independent observations.</p>
<table class="t" style="font-size:27px">
<thead><tr><th class="txt">p-value</th><th class="n">ordinary SE</th><th class="n">clustered by bank</th></tr></thead>
<tbody>
<tr><td>SIZE</td><td class="n">0.000</td><td class="n petrol"><strong>0.071</strong></td></tr>
<tr><td>EQTA</td><td class="n">0.138</td><td class="n">0.155</td></tr>
</tbody>
</table>
</div>

<!--
Step one: the coefficients come from b equals X prime X inverse X prime y, with 72 ROA values and five regressors plus a constant.

Step two: t is b over its standard error, and the F test checks the model as a whole.

Step three matters most. A bank seen eight times is not eight independent observations. Clustered standard errors fix that. Think of a sandwich: the bread is X prime X inverse, the filling adds up residuals inside each bank.

The cost is precision: the p-value of SIZE goes from 0.000 to 0.071.

If asked, are nine clusters enough? Few clusters understate standard errors, which is why we use t with 8 degrees of freedom, a conservative choice. A wild cluster bootstrap would be the next step.
-->

---
speaker: 2
---

# Fixed effects give each bank its own baseline

<div style="display:grid;grid-template-columns:960px 1fr;gap:80px;margin-top:0px">
<div>
<ParallelLinesDiagram />
<p class="cap" style="margin-top:6px">Schematic, not data.</p>
</div>
<div style="font-size:28px">

$$\text{ROA}_{it}=\alpha_i+\beta_1\text{EQTA}_{it}+\dots+\varepsilon_{it}$$

<p class="small" style="margin-top:14px">OLS plus 8 bank dummies, Bank CenterCredit as reference. Absorbs whatever a bank keeps over time: business model, owner.</p>

<div style="margin-top:20px">

$$F=\frac{(RSS_{pooled}-RSS_{FE})/8}{RSS_{FE}/(N-k_{FE})},\quad H_0:\text{all }\alpha_i\text{ equal}$$

</div>
<div style="margin-top:14px">

$$\text{within }R^2=1-\frac{RSS_{FE}}{\sum(\text{ROA}_{it}-\overline{\text{ROA}}_i)^2}$$

</div>
</div>
</div>

<div class="cap" style="position:absolute;left:96px;right:96px;bottom:100px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:48px">
<span><strong style="color:var(--ink)">Breusch-Pagan.</strong> Regress e² on X; LM = N × R², χ²(5). H<sub>0</sub>: constant variance.</span>
<span><strong style="color:var(--ink)">Jarque-Bera.</strong> Skewness and kurtosis of residuals. H<sub>0</sub>: normal residuals.</span>
<span><strong style="color:var(--ink)">Tools.</strong> Python with numpy and scipy, formulas by hand; Excel LINEST check.</span>
</div>

<!--
Pooled OLS draws one line through all banks. Fixed effects give each bank its own intercept, alpha i, and keep one common slope.

We estimate it as OLS plus eight bank dummies, with Bank CenterCredit as the reference. This absorbs anything a bank keeps over time, like its business model or owner. The slope now means: when this bank's equity ratio rises, what happens to its own ROA.

GDP and the base rate change only by year, so they are weakly identified. The F test asks whether the bank intercepts really differ, and two residual tests check variance and normality.

If asked, why not random effects? The F test rejects pooled OLS, and random effects need bank effects uncorrelated with the regressors. That is unlikely, since business model is tied to size and capital.

Over to our third speaker.
-->

---
speaker: 3
---

# Size matters everywhere; capital matters within banks

<table class="t" style="font-size:27px;margin-top:-14px">
<thead><tr><th style="width:24%">Dependent variable: ROA, %</th><th class="n">(1) Pooled OLS</th><th class="n">(2) Fixed effects</th><th class="n">(3) Pooled, no outliers</th></tr></thead>
<tbody>
<tr><td>EQTA</td><td class="n">0.087 <span class="se">(0.055)</span></td><td class="n sig">0.183*** <span class="se">(0.052)</span></td><td class="n">0.072 <span class="se">(0.049)</span></td></tr>
<tr><td>NPL</td><td class="n">−0.013 <span class="se">(0.021)</span></td><td class="n">−0.023 <span class="se">(0.026)</span></td><td class="n">0.052 <span class="se">(0.099)</span></td></tr>
<tr><td>SIZE</td><td class="n sig">1.521* <span class="se">(0.729)</span></td><td class="n sig">1.720* <span class="se">(0.909)</span></td><td class="n sig">1.392* <span class="se">(0.710)</span></td></tr>
<tr><td>GDP</td><td class="n">−0.002 <span class="se">(0.059)</span></td><td class="n">−0.020 <span class="se">(0.073)</span></td><td class="n">−0.033 <span class="se">(0.037)</span></td></tr>
<tr><td>RATE</td><td class="n">−0.064 <span class="se">(0.129)</span></td><td class="n">−0.097 <span class="se">(0.138)</span></td><td class="n">0.004 <span class="se">(0.093)</span></td></tr>
<tr class="sep"><td>Constant</td><td class="n">−9.174* <span class="se">(4.092)</span></td><td class="n txt muted">bank-specific</td><td class="n">−8.941* <span class="se">(4.310)</span></td></tr>
<tr><td>Bank fixed effects</td><td class="n">No</td><td class="n">Yes</td><td class="n">No</td></tr>
<tr><td>Observations</td><td class="n">72</td><td class="n">72</td><td class="n">69</td></tr>
<tr><td>R²</td><td class="n">0.266 <span class="se">(adj. 0.210)</span></td><td class="n">0.774 <span class="se">(within 0.313)</span></td><td class="n">0.259</td></tr>
<tr><td>F-test</td><td class="n txt">F(5, 66) = 4.78***</td><td class="n txt">bank effects F(8, 58) = 16.32***</td><td class="n"></td></tr>
</tbody>
</table>

<p class="cap" style="margin-top:22px">Standard errors clustered by bank in brackets; p-values from t with 8 df. * p&lt;0.10, ** p&lt;0.05, *** p&lt;0.01. Column (3) drops Bereke Bank 2022 and Jusan Bank 2019 and 2020.</p>

<!--
Here are all the results in one table, with clustered standard errors.

Column one, pooled OLS. Only SIZE is significant: 1.52, at the ten percent level. The model explains 27 percent of the variation in ROA.

Column two, fixed effects. The F test for bank effects is 16.32, so pooled OLS is rejected, and R squared jumps to 0.77. Here EQTA becomes 0.183, significant at one percent, and SIZE stays positive at 1.72.

Column three drops the three most extreme observations, and almost nothing changes.

NPL, GDP and the base rate are never significant.

If asked why GDP and RATE are insignificant: they vary only across eight years, which carries very little information.
-->

---
speaker: 3
---

# What the coefficients mean in plain numbers

<div style="display:grid;grid-template-columns:780px 1fr;gap:100px;margin-top:-4px">
<div>
  <div style="margin-bottom:36px">
    <div class="hero-m petrol">+1.05<span class="unit">p.p. ROA</span></div>
    <div class="small" style="margin-top:10px">for a bank twice as large <span class="muted">(+0.15 p.p. per +10% assets)</span></div>
  </div>
  <div style="margin-bottom:36px" class="rule-t">
    <div class="hero-m">+0.18<span class="unit">p.p. ROA</span></div>
    <div class="small" style="margin-top:10px">per +1 p.p. of a bank's own equity ratio <span class="muted">(FE, p = 0.008)</span></div>
  </div>
  <div class="rule-t">
    <div class="hero-m">+4.98<span class="unit">p.p.</span></div>
    <div class="small" style="margin-top:10px">Kaspi's baseline over Bank CenterCredit <span class="muted">(p &lt; 0.001)</span></div>
  </div>
</div>
<div>
  <h2 style="margin-bottom:0">Bank intercepts vs Bank CenterCredit, p.p.</h2>
  <InterceptBars />
</div>
</div>

<p class="small" style="position:absolute;left:96px;right:96px;bottom:104px;max-width:1650px">Pooled, EQTA looks weak: Otbasy and Jusan hold the most capital but are not the most profitable. Within each bank, more capital goes with more ROA.</p>

<!--
So what do these numbers mean?

SIZE is in logs. A bank with 10 percent more assets has about 0.15 percentage points higher ROA, and a bank twice as large about 1.05 points.

Inside a bank, one extra point of equity ratio goes with 0.18 points of ROA.

And Kaspi's own baseline is almost 5 points above Bank CenterCredit.

Why is EQTA weak in pooled OLS? The best-capitalised banks, Otbasy and Jusan, are not the most profitable, while Kaspi earns the most with an average equity ratio.

If asked about reverse causality: yes, profitable banks retain earnings, which raises equity. So we speak of associations. Lags or dynamic GMM, as in Athanasoglou 2005, would be the next step.
-->

---
speaker: 3
---

# The results survive outliers and common year shocks

<div style="display:grid;grid-template-columns:900px 1fr;gap:90px;margin-top:-10px">
<div>
<ResidualPlot />
<p class="cap" style="margin-top:2px">Residuals against fitted values, pooled OLS.</p>
</div>
<div style="font-size:28px;line-height:1.35">
  <div style="padding-bottom:18px;border-bottom:1px solid var(--rule)">
    <strong>Breusch-Pagan p = 0.76</strong><br><span class="muted">No sign of heteroskedasticity.</span>
  </div>
  <div style="padding:18px 0;border-bottom:1px solid var(--rule)">
    <strong>Jarque-Bera p &lt; 0.001</strong><br><span class="muted">Non-normal residuals, driven by Kaspi and Bereke 2022: the bank effect pooled OLS ignores.</span>
  </div>
  <div style="padding:18px 0;border-bottom:1px solid var(--rule)">
    <strong>Without 3 extreme observations</strong><br><span class="muted">Coefficients barely move; SIZE b = 1.39, p = 0.085.</span>
  </div>
  <div v-click style="padding-top:18px">
    <strong class="petrol">Adding year fixed effects makes both stronger</strong><br><span class="muted">SIZE 2.38 (p = 0.037), EQTA 0.25 (p = 0.001). Year effects jointly insignificant, p = 0.20.</span>
  </div>
</div>
</div>

<!--
Are the results robust?

Breusch-Pagan does not reject constant variance, p of 0.76. Jarque-Bera does reject normality, but the plot shows why: all eight Kaspi points sit above zero, and Bereke 2022 is far below. That is exactly the bank effect that pooled OLS ignores.

Dropping the three most extreme observations barely moves the coefficients.

[click] Last, we added year fixed effects to remove common shocks and sector-wide growth. Both effects get stronger: SIZE 2.38, EQTA 0.25.

If asked whether SIZE is just a time trend, since assets tripled: with year effects it gets bigger, and with a linear trend it is 2.37, p 0.035. The caveat is that within a bank, SIZE and time correlate at 0.87.
-->

---
speaker: 3
---

# Capital is supported within banks, size weakly, bad loans not at all

<div style="margin-top:-6px;font-size:29px">
<div style="display:grid;grid-template-columns:330px 370px 1fr;gap:40px;padding:16px 0;border-top:3px solid var(--ink);border-bottom:1px solid var(--rule)">
  <strong>H1 Capital (+)</strong><strong class="petrol">Supported within banks</strong><span class="muted">FE: 0.183, p = 0.008</span>
</div>
<div style="display:grid;grid-template-columns:330px 370px 1fr;gap:40px;padding:16px 0;border-bottom:1px solid var(--rule)">
  <strong>H2 NPL (−)</strong><strong class="terra">Not supported</strong><span class="muted">Never significant, sign flips without outliers. As in Yespergenova (2023): bad loans were written off around the 2019 AQR.</span>
</div>
<div style="display:grid;grid-template-columns:330px 370px 1fr;gap:40px;padding:16px 0;border-bottom:1px solid var(--rule)">
  <strong>H3 Size (+)</strong><strong class="petrol" style="font-weight:500">Weakly supported</strong><span class="muted">p = 0.071 to 0.095 in the main models; 0.037 with year effects</span>
</div>
</div>

<p style="font-size:44px;font-weight:500;line-height:1.25;margin:60px 0 0;max-width:1700px">Profitability in Kazakhstan is mostly a bank-specific story.<br>Larger and better-capitalised banks earn more.</p>

<div style="display:grid;grid-template-columns:1fr 1fr;gap:80px;position:absolute;left:96px;right:96px;bottom:100px">
<div class="cap">
<strong style="color:var(--ink)">Limitations.</strong> 72 observations, 9 clusters. Proxy balances for 2021-23. No cost-to-income or fee income. Profit can feed equity, so these are associations.
</div>
<div class="cap">
<strong style="color:var(--ink)">Implications.</strong> More capital does not mean lower returns, so stricter capital rules need not hurt. Next: cost and fee data from IFRS, more banks, quarterly data.
</div>
</div>

<!--
Our verdict.

H1 is supported within banks. H2 is not supported: NPL is small, never significant, and even flips sign once we drop outliers. That matches the earlier Kazakh study. Most bad loans were provisioned or written off around the 2019 review, so they no longer hit current profit. H3 is weakly supported: ten percent in the main models, five percent with year effects.

The main message: profitability in Kazakhstan is mostly a bank-specific story.

Limits: few observations, proxy balances, no cost data, possible reverse causality. So read these as associations. And more capital does not seem to cost banks their returns.
-->

---
speaker: 3
dark: true
---

<div style="position:absolute;left:96px;top:300px">
<div style="font-size:120px;font-weight:300;letter-spacing:-0.03em;line-height:1">Thank you.</div>
<div style="font-size:56px;font-weight:300;color:var(--dark-accent);margin-top:26px">Questions?</div>
<div style="margin-top:90px"><SpeakerNames /></div>
</div>

<!--
Thank you for your attention. We are happy to take your questions.

Backup slides follow, with the code, the Excel check, the full standard error comparison, the two-way fixed effects model, bank profiles and short answers to likely questions.
-->

---
backup: B1
---

# The whole estimator fits on one screen of numpy

<div style="display:grid;grid-template-columns:1.25fr 1fr;gap:80px;margin-top:-6px">
<pre class="code-plain" v-pre><span class="k">def</span> ols(y, X, groups=<span class="k">None</span>):
    n, k = X.shape
    XtX_inv = np.linalg.inv(X.T @ X)
    b = XtX_inv @ X.T @ y                 <span class="c"># b = (X'X)^-1 X'y</span>
    e = y - X @ b
    <span class="k">if</span> groups <span class="k">is None</span>:                    <span class="c"># ordinary SE</span>
        V = (e @ e) / (n - k) * XtX_inv
        df_t = n - k
    <span class="k">else</span>:                                 <span class="c"># clustered by bank</span>
        G = len(np.unique(groups))
        meat = np.zeros((k, k))
        <span class="k">for</span> g <span class="k">in</span> np.unique(groups):
            s = X[groups == g].T @ e[groups == g]
            meat += np.outer(s, s)
        V = G/(G-1) * (n-1)/(n-k) * XtX_inv @ meat @ XtX_inv
        df_t = G - 1                      <span class="c"># t with 8 df</span>
    se = np.sqrt(np.diag(V))
    p = 2 * stats.t.sf(np.abs(b / se), df_t)
    <span class="k">return</span> b, se, p</pre>
<div>
<h3>Fixed effects (LSDV)</h3>
<pre class="code-plain" v-pre style="font-size:23px">D = pd.get_dummies(df["Bank"],
        drop_first=<span class="k">True</span>, dtype=float)
X_fe = np.column_stack([X_pool, D])</pre>
<h3 style="margin-top:40px">F-test, H<sub>0</sub>: equal intercepts</h3>
<pre class="code-plain" v-pre style="font-size:23px">q, k_fe = D.shape[1], X_fe.shape[1]
F = ((rss_pool - rss_fe) / q) \
    / (rss_fe / (N - k_fe))
p = stats.f.sf(F, q, N - k_fe)</pre>
<p class="cap" style="margin-top:40px">Full script: analysis/bank_profitability_analysis.py</p>
</div>
</div>

<!--
This is the core of our code. The ols function computes b from the matrix formula, then either ordinary or bank-clustered standard errors. The clustered version sums score vectors bank by bank, which is the filling of the sandwich, and applies the usual small-sample correction. Fixed effects simply add eight bank dummies with get_dummies. The F test compares the residual sums of squares of the two models.
-->

---
backup: B2
---

# Excel's LINEST gives the same pooled coefficients

<div style="display:grid;grid-template-columns:1.2fr 1fr;gap:90px;margin-top:-6px">
<table class="t" style="font-size:27px">
<thead><tr><th>Sheet Excel_OLS_check</th><th class="n">coef</th><th class="n">SE</th><th class="n">t</th><th class="n">p</th></tr></thead>
<tbody>
<tr><td>Intercept</td><td class="n">−9.174</td><td class="n">2.836</td><td class="n">−3.234</td><td class="n">0.002</td></tr>
<tr><td>EQTA</td><td class="n">0.087</td><td class="n">0.058</td><td class="n">1.501</td><td class="n">0.138</td></tr>
<tr><td>NPL</td><td class="n">−0.013</td><td class="n">0.043</td><td class="n">−0.295</td><td class="n">0.769</td></tr>
<tr><td>SIZE</td><td class="n">1.521</td><td class="n">0.388</td><td class="n">3.915</td><td class="n">0.000</td></tr>
<tr><td>GDP</td><td class="n">−0.002</td><td class="n">0.115</td><td class="n">−0.017</td><td class="n">0.987</td></tr>
<tr><td>RATE</td><td class="n">−0.064</td><td class="n">0.087</td><td class="n">−0.735</td><td class="n">0.465</td></tr>
<tr><td>R², F(5, 66)</td><td class="n">0.266</td><td class="n" colspan="2">4.78</td><td class="n">0.0009</td></tr>
</tbody>
</table>
<div>
<pre class="code-plain" v-pre style="font-size:22px;white-space:pre-wrap">=INDEX(LINEST(Data!$E$2:$E$73,
   Data!$F$2:$J$73, TRUE, TRUE), 1, 4)</pre>
<p class="small" style="margin-top:28px">LINEST returns coefficients in reverse column order; row 2 holds the standard errors.</p>
<p class="cap" style="margin-top:20px">Excel gives ordinary standard errors only. Clustered SE and fixed effects need Python.</p>
</div>
</div>

<!--
The pooled coefficients can be checked in Excel. The sheet Excel_OLS_check uses LINEST on the data sheet and reproduces every coefficient, standard error, R squared and the F statistic. These are ordinary standard errors: Excel cannot cluster them by bank, which is why the main analysis is in Python.
-->

---
backup: B3
---

# Clustering costs SIZE its 1% significance

<table class="t" style="font-size:28px;margin-top:-6px;max-width:1500px">
<thead><tr><th>Pooled OLS</th><th class="n">coef</th><th class="n">ordinary SE</th><th class="n">p</th><th class="n">clustered SE</th><th class="n">p</th></tr></thead>
<tbody>
<tr><td>Constant</td><td class="n">−9.174</td><td class="n">2.836</td><td class="n">0.002</td><td class="n">4.092</td><td class="n">0.055</td></tr>
<tr><td>EQTA</td><td class="n">0.087</td><td class="n">0.058</td><td class="n">0.138</td><td class="n">0.055</td><td class="n">0.155</td></tr>
<tr><td>NPL</td><td class="n">−0.013</td><td class="n">0.043</td><td class="n">0.769</td><td class="n">0.021</td><td class="n">0.556</td></tr>
<tr><td>SIZE</td><td class="n">1.521</td><td class="n">0.388</td><td class="n">0.000</td><td class="n">0.729</td><td class="n sig">0.071</td></tr>
<tr><td>GDP</td><td class="n">−0.002</td><td class="n">0.115</td><td class="n">0.987</td><td class="n">0.059</td><td class="n">0.975</td></tr>
<tr><td>RATE</td><td class="n">−0.064</td><td class="n">0.087</td><td class="n">0.465</td><td class="n">0.129</td><td class="n">0.633</td></tr>
</tbody>
</table>

<p class="small" style="margin-top:40px;max-width:1400px">Ordinary p-values use t with 66 df; clustered p-values use t with 8 df, so even similar standard errors give larger p-values.</p>

<!--
Here are all six rows side by side. For SIZE the standard error almost doubles, from 0.388 to 0.729, and the p-value moves from 0.000 to 0.071. For EQTA, NPL and GDP the clustered standard error is actually smaller, but the p-values still rise because we use only eight degrees of freedom.
-->

---
backup: B4
---

# Removing common year shocks makes SIZE and EQTA stronger

<div style="display:grid;grid-template-columns:1fr 1fr;gap:100px;margin-top:-6px">
<div>
<h2>Bank and year fixed effects</h2>
<table class="t" style="font-size:27px">
<thead><tr><th></th><th class="n">coef (SE)</th><th class="n">p</th></tr></thead>
<tbody>
<tr><td>EQTA</td><td class="n sig">0.249 <span class="se">(0.049)</span></td><td class="n">0.001</td></tr>
<tr><td>NPL</td><td class="n">−0.017 <span class="se">(0.027)</span></td><td class="n">0.551</td></tr>
<tr><td>SIZE</td><td class="n sig">2.383 <span class="se">(0.955)</span></td><td class="n">0.037</td></tr>
<tr><td>GDP, RATE</td><td class="n muted" colspan="2">absorbed by year dummies</td></tr>
<tr><td>R²</td><td class="n">0.802</td><td class="n"></td></tr>
<tr><td>Year effects</td><td class="n txt">F(7, 53) = 1.45</td><td class="n">0.20</td></tr>
</tbody>
</table>
</div>
<div>
<h2>Bank fixed effects and a linear trend</h2>
<table class="t" style="font-size:27px">
<thead><tr><th></th><th class="n">coef</th><th class="n">p</th></tr></thead>
<tbody>
<tr><td>EQTA</td><td class="n sig">0.213</td><td class="n">0.003</td></tr>
<tr><td>SIZE</td><td class="n sig">2.370</td><td class="n">0.035</td></tr>
<tr><td>Trend</td><td class="n">−0.283</td><td class="n">0.20</td></tr>
</tbody>
</table>
<p class="cap" style="margin-top:14px">NPL, GDP and RATE included, not significant.</p>
</div>
</div>

<p class="small" style="margin-top:44px;max-width:1500px">Caveat: within a bank, SIZE and the year correlate at 0.87. That widens the standard errors, yet SIZE stays significant. N = 72, SE clustered by bank.</p>

<!--
Assets tripled in nominal terms, so one could argue SIZE just picks up time. We checked two ways. With year dummies, SIZE rises to 2.38 and EQTA to 0.25, both significant, while the year effects themselves are jointly insignificant. With a linear trend instead, SIZE is 2.37. The caveat is the 0.87 within-bank correlation between SIZE and the year.
-->

---
backup: B5
---

# Nine banks, nine different stories

<table class="t" style="font-size:26px;margin-top:-10px">
<tbody>
<tr><td style="width:290px"><strong class="petrol">Kaspi Bank</strong></td><td>Most profitable in every year, ROA 6.4 to 10.0%.</td></tr>
<tr><td><strong>Halyk Bank</strong></td><td>Largest bank. ROA 3.3 to 5.1%, EQTA 11.8 to 17.4%.</td></tr>
<tr><td><strong>Jusan Bank</strong></td><td>NPL over 38% in 2019-20 (Tsesnabank legacy); ROA 4.3-5.1% in 2023-25; EQTA 29.7% in 2025.</td></tr>
<tr><td><strong>Bank CenterCredit</strong></td><td>ROA 0.1-1.0% until 2021, then 2.7-4.5%; NPL from over 6% to under 2%.</td></tr>
<tr><td><strong class="terra">Bereke Bank</strong></td><td>The only loss in the sample: −4.4% in 2022, after sanctions on Sberbank.</td></tr>
<tr><td><strong>Eurasian Bank</strong></td><td>ROA fell from 3.1% in 2024 to 0.5% in 2025.</td></tr>
<tr><td><strong>ForteBank</strong></td><td>Steady improvement, ROA 1.5 to 3.9%.</td></tr>
<tr><td><strong>Bank RBK</strong></td><td>Steady improvement, ROA 2.0 to 2.5%.</td></tr>
<tr><td><strong>Otbasy Bank</strong></td><td>State housing savings bank, NPL near zero, ROA 2-4%.</td></tr>
</tbody>
</table>

<!--
A one-line profile of each bank, useful if the committee asks about a specific name. Kaspi tops every year. Halyk improves steadily. Jusan recovers from its Tsesnabank legacy and becomes the most capitalised bank. Bank CenterCredit turns around after 2021. Bereke has the only loss, in 2022. Eurasian drops sharply in 2025.
-->

---
backup: B6
---

# Short answers to the questions we expect

<div style="display:grid;grid-template-columns:1fr 1fr;column-gap:90px;row-gap:40px;font-size:27px;line-height:1.4;margin-top:4px">
<div><strong>Are 9 clusters enough?</strong><br><span class="muted">Few clusters understate SE, so we use t with 8 df, which is conservative. A wild cluster bootstrap is the textbook next step.</span></div>
<div><strong>Why fixed, not random effects?</strong><br><span class="muted">F(8, 58) = 16.32 rejects pooled OLS. RE needs bank effects uncorrelated with the regressors; business model is tied to size and capital.</span></div>
<div><strong>Is SIZE just a time trend?</strong><br><span class="muted">With year effects SIZE is 2.38 (p = 0.037); with a linear trend 2.37 (p = 0.035). Caveat: within-bank correlation with time is 0.87.</span></div>
<div><strong>Reverse causality, EQTA and ROA?</strong><br><span class="muted">Possible: profitable banks retain earnings. So we speak of associations; lags or dynamic GMM (Athanasoglou et al., 2005) come next.</span></div>
<div><strong>Why is NPL insignificant?</strong><br><span class="muted">Legacy bad loans were written off around the 2019 AQR.(Jusan: NPL over 38%, ROA 2.3-2.8%). Same as Yespergenova et al. (2023).</span></div>
<div><strong>Why are GDP and RATE insignificant?</strong><br><span class="muted">They change only across 8 years, which carries very little information.</span></div>
</div>

<!--
Six short answers for the questions we expect most often. Each speaker should know all six, not only those for their own part.
-->
