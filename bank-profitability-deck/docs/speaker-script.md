# Speaker script: Determinants of Bank Profitability in Kazakhstan, 2018-2025

Total talk: about 10 minutes, 15 slides. Speak calmly, about 140 words per minute. Times below are estimates.

## Speaker 1: Aida Miramanova (slides 1-5, about 3:25)

_Context, question, literature, data_

### Slide 1. Title slide  _(~37 s)_

Good morning. We are Aida Miramanova, Samer Belimov and Aldiyar Nurushev.

Our project asks a simple question: why do some Kazakh banks earn much more than others?

We study the nine largest banks from 2018 to 2025. The line at the bottom is their average return on assets: it rose from 2.3 to 3.4 percent.

So the sector became more profitable. We want to know whether a bank's capital, its bad loans and its size explain who earns more.

I will start with the context.

### Slide 2. Kazakh banks earn a lot, but two banks take most of the profit  _(~44 s)_

This is the sector today. Banks hold 70.8 trillion tenge of assets and earned 2.7 trillion of net profit in 2025, 6.6 percent more than a year before.

ROA, return on assets, is profit per 100 tenge of assets. For the sector it is 4.1 percent, which is high, and only 3.6 percent of loans are seriously overdue.

But look at the green bar: Halyk and Kaspi alone earn about 57 percent of all profit. So the average hides very different banks.

The timeline shows the hard decade behind this: devaluation, bank closures, a big asset quality review, COVID and high rates.

### Slide 3. We test three simple ideas about what makes a bank profitable  _(~43 s)_

Our research question: how do capital, bad loans and size affect the ROA of Kazakh banks?

We test three ideas from the literature.

H1: more capital means more profit. A bank with more of its own money looks safer, so depositors and lenders accept a lower interest rate.

H2: more bad loans means less profit. These loans stop paying interest, and the bank has to set money aside to cover the losses.

H3: bigger banks earn more, because fixed costs are spread over more business.

We also take into account the economy: GDP growth and the base rate.

### Slide 4. Other countries agree that bad loans hurt; capital and size are mixed  _(~39 s)_

Here is what earlier research found. Each dot is one study.

Look at the bad loans row: almost all red dots, so nearly everyone finds that bad loans lower profit.

Capital and size are mixed. Capital helps in Greece, Africa and Switzerland, but not in the US. Size helps in emerging markets, less in rich ones.

The only bank-level study of Kazakhstan, by Yespergenova and co-authors, ends in 2020. That is our gap: we use data up to 2025, after the big clean-up of bad loans and the digital boom.

### Slide 5. Our data: 9 banks × 8 years = 72 observations, 86% of the sector  _(~42 s)_

Our data: nine banks, each observed for eight years, from 2018 to 2025. That gives 72 observations. Together these banks hold 86 percent of all sector assets.

On the left, every green square is one bank in one year. All squares are filled, so we have what is called a balanced panel.

We took the top ten banks of 2025 that have data for all eight years. Freedom Bank drops out because it has no data before 2021.

The numbers come from the National Bank, through Halyk Finance reviews.

Now Samer will explain the variables and methods.

## Speaker 2: Samer Belimov (slides 6-10, about 3:49)

_Variables, data patterns, methods_

### Slide 6. Each variable is a simple ratio that anyone can compute  _(~47 s)_

Each variable is a simple ratio.

ROA is what we explain: profit per 100 tenge of assets. EQTA shows how much of the bank is financed by its own money. NPL is the share of loans that are more than 90 days late. SIZE is the logarithm of assets. GDP and the base rate describe the economy.

The equation below is our model. Each beta tells how much ROA moves when one variable grows by one unit, keeping the others fixed. The model estimates these betas for us.

We use a log for size because Halyk is seven times bigger than RBK, and a log compares banks in percent.

### Slide 7. The sector tripled and cleaned up, but banks stay very different  _(~47 s)_

On the left are the averages. Assets of our nine banks tripled, from 20 to 60.6 trillion tenge. Average ROA rose from 2.3 to 3.4 percent. Bad loans fell from about 10 percent to 4 in one year, 2021, after the asset quality review. And banks added capital.

On the right is ROA for each bank and year; darker green means more profit. Read along a row: the colour hardly changes. Read down a column: it changes a lot.

Kaspi is above 6 percent every year. Bereke lost money in 2022 after sanctions. So each bank keeps its own level, and our model must allow for that.

### Slide 8. Size moves most with profit, and our variables do not overlap  _(~44 s)_

Before the regression we look at simple correlations. r goes from minus one to plus one; plus means the two move together.

Size has the strongest link with ROA, 0.48, and three stars mean this is very unlikely to be chance. Capital is weak, and bad loans are almost unrelated to ROA.

But correlation looks at one pair at a time. A regression looks at all variables together, so first we check that they do not copy each other. That is the VIF. All values are below 2, far from the danger level of 10. So we can trust the regression.

### Slide 9. Regression draws the best line, and we count each bank only once  _(~44 s)_

Now the method. Step one is ordinary least squares. It chooses the betas so that the gap between actual and predicted ROA, squared and summed, is as small as possible. In Python that is one line of matrix algebra, which we wrote ourselves.

Step two: is an effect real or just noise? The p-value is the chance of seeing such a coefficient if the true effect were zero. Below 0.10, we call it significant.

Step three: one bank seen eight times is not eight independent facts. Clustered standard errors fix that. It is stricter: for size, p goes from 0.000 to 0.071.

### Slide 10. Fixed effects give every bank its own starting level  _(~47 s)_

Remember the heat map: each bank keeps its own level. Fixed effects build this into the model. On the left, one line for all banks. On the right, every bank gets its own starting level, alpha i, but the slope is shared.

Now the slope answers a cleaner question: when the same bank adds capital, what happens to its own ROA?

Is this needed? The F-test compares the two models. F is 16.32 with a p-value close to zero, so the banks really differ, and fixed effects are the right choice. The model now explains 77 percent of ROA instead of 27.

Now Aldiyar will present the results.

## Speaker 3: Aldiyar Nurushev (slides 11-15, about 3:26)

_Results, meaning, conclusions_

### Slide 11. Results: size matters in every model, capital matters within each bank  _(~42 s)_

Here are the main results. How to read the table: the number is the effect on ROA, the bracket shows how uncertain it is, and green cells with stars are significant.

Column one draws one line for all banks: only size is significant.

Column two is the fixed effects model, our preferred one. Capital becomes strongly significant, 0.183 with three stars, and size stays positive.

Column three removes three extreme observations: almost nothing changes.

Bad loans, GDP and the base rate are never significant. With fixed effects the model explains 77 percent of the differences in ROA.

### Slide 12. What the numbers mean in tenge  _(~43 s)_

What do these numbers mean in practice?

Size is in logs. Multiply 1.52 by the log of two and you get 1.05: a bank twice as large earns about one more tenge of profit per 100 tenge of assets.

Capital: when a bank raises its own capital ratio by one point, its ROA rises by 0.18 points.

And on the right are the banks' own levels. Kaspi is almost five points above the base bank, and this is highly significant. The others are close to zero. Kaspi's payments business earns money that capital and size do not explain.

### Slide 13. The results hold when we remove outliers and year shocks  _(~40 s)_

Can we trust the results? We ran four checks.

The plot shows prediction errors. Breusch-Pagan checks whether errors are bigger for some banks: they are not.

Jarque-Bera says the errors are not bell-shaped. The plot shows why: all eight Kaspi points are above zero, and Bereke 2022 is far below. That is exactly the bank effect that fixed effects absorb.

Removing the three most extreme points changes almost nothing.

Finally, assets tripled over time, so maybe size just reflects the years. We added year effects, and both size and capital became even stronger.

### Slide 14. Verdict: capital and size help, bad loans do not explain profit  _(~41 s)_

So, our three hypotheses.

H1, capital: supported. When a bank increases its capital, its ROA rises.

H2, bad loans: not supported. This surprised us, but the earlier Kazakh study found the same. Most old bad loans were provisioned or written off around the 2019 review, so they no longer hit current profit. Jusan had 38 percent bad loans and still earned money.

H3, size: weakly supported. It is positive in every model, but significant only at ten percent, and at five percent with year effects.

The main message: profit is mostly a bank-specific story.

### Slide 15. What we learned  _(~40 s)_

To conclude.

First, more capital does not cost banks profit. For the regulator this means stricter capital rules need not hurt returns.

Second, size and a bank's own business model, like Kaspi's, matter more than the general economy.

Our limits: only 72 observations, some balance figures are approximations, and we had no data on costs or fees. Also, profit itself raises capital, so we show links, not proof of cause.

Next steps would be more banks and quarterly data.

Thank you for your attention. We are happy to answer your questions.

## If the teacher asks (prepared answers, not part of the talk)

**Are 9 clusters enough?** Few clusters can make standard errors too small. That is why we take p-values from a t-distribution with 8 degrees of freedom, which is conservative. A wild cluster bootstrap would be the next step.

**Why fixed effects and not random effects?** The F-test rejects pooled OLS, F(8, 58) = 16.32. Random effects need bank effects to be unrelated to our variables, which is unlikely: a bank's business model is linked to its size and capital.

**Is SIZE just a time trend? Assets tripled.** We checked. With year effects SIZE becomes 2.38 (p = 0.037); with a linear trend 2.37 (p = 0.035). The caveat: within a bank, size and the year correlate at 0.87.

**Could profit cause capital, not the other way round?** Yes, profitable banks keep their earnings and their equity grows. So we speak of associations, not causes. Lagged variables or dynamic GMM, as in Athanasoglou et al. (2005), would be the next step.

**Why are bad loans not significant?** Most legacy bad loans were provisioned or written off around the 2019 asset quality review, so they no longer hit current profit. Jusan had over 38% bad loans in 2019-20 and still earned 2.3-2.8%. Yespergenova et al. (2023) found the same.

**Why are GDP and the base rate not significant?** They change only from year to year, and we have just eight years, so there is very little information.

**Why ROA and not ROE?** ROE equals ROA times assets over equity, so it depends mechanically on capital, which is one of our explanatory variables.

**How did you compute everything?** In Python with numpy, pandas and scipy; we wrote the formulas ourselves (b = (X'X)^-1 X'y, clustered errors, F-test). The pooled coefficients were checked in Excel with LINEST.
