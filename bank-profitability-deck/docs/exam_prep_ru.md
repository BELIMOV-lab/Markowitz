# Quantitative Methods in Finance: пробный экзамен

30 тестовых вопросов (по 1 баллу) и открытый вопрос на 10 баллов. Вопросы на английском, как на экзамене; ответы и разборы на русском, в конце файла. Сначала решите сами, потом сверяйтесь.

Темы: вероятность, описательная статистика, стоимость денег во времени, распределения, выборка и оценивание, OLS и нарушения предпосылок, logit/probit/Tobit, факторные модели.

## Part A. Multiple choice (30 × 1 point)

**1.** P(A) = 0.4, P(B) = 0.5, P(A and B) = 0.1. What is P(A or B)?

A) 0.90\
B) 0.80\
C) 0.20\
D) 0.70

**2.** An analyst forecasts EPS of 2.00, 2.20, 2.45 and 2.60 with probabilities 0.16, 0.24, 0.45 and 0.15. Expected EPS is closest to:

A) 2.31\
B) 2.40\
C) 2.34\
D) 2.30

**3.** 60% of firms have good management. A well-managed firm beats earnings forecasts with probability 0.8, a badly managed one with probability 0.3. A firm has just beaten its forecast. The probability that it has good management is:

A) 0.80\
B) 0.60\
C) 0.48\
D) 0.69

**4.** To compute the variance of a portfolio of 10 assets, how many distinct covariance terms are needed?

A) 10\
B) 90\
C) 100\
D) 45

**5.** A distribution has mean 52, median 48 and mode 44. The distribution is:

A) symmetric\
B) negatively skewed\
C) positively skewed\
D) uniform

**6.** Student A: mean 60, SD 11. Student B: mean 70, SD 10. Which statement is correct?

A) A is more consistent, CV = 18.3%\
B) B is more consistent, CV = 14.3%\
C) Both are equally consistent\
D) A is more consistent because its SD is larger

**7.** Credit ratings (AAA, AA, A, BBB...) are ordinal. Which measure of association is the most appropriate?

A) Pearson correlation\
B) Covariance\
C) Spearman rank correlation\
D) Coefficient of variation

**8.** The future value of 100 invested for 5 years at 10% compounded annually is:

A) 150.00\
B) 161.05\
C) 155.13\
D) 164.87

**9.** A stated annual rate of 8% is compounded semiannually. The effective annual rate is:

A) 8.00%\
B) 8.24%\
C) 8.30%\
D) 8.16%

**10.** A perpetuity pays 100 per year, with the first payment at t = 5. At r = 10%, its present value today is closest to:

A) 683\
B) 1,000\
C) 621\
D) 751

**11.** Bonds A and B have the same maturity and liquidity. A yields 10%, B yields 12%. The 2% difference is best explained by the:

A) inflation premium\
B) maturity premium\
C) default risk premium\
D) real risk-free rate

**12.** In a portfolio of 25 independent bonds, each with probability of default 0.107, the variance of the number of defaults is:

A) 2.675\
B) 2.388\
C) 0.096\
D) 1.545

**13.** Returns are normal with mean 8% and SD 4%. The z-score of a 14% return is:

A) 1.50\
B) 3.50\
C) 0.67\
D) 6.00

**14.** Why are asset prices usually modelled as lognormal rather than normal?

A) The lognormal is symmetric\
B) The lognormal is bounded at zero and right-skewed\
C) The lognormal has thinner tails than the normal\
D) The lognormal has kurtosis exactly 3

**15.** The F-distribution is:

A) symmetric and used to test a single mean\
B) defined by one df and used to test a single variance\
C) the ratio of two independent chi-square variables, used to test equality of two variances\
D) the sum of squared standard normals, used for correlations

**16.** A sample of n = 100 has standard deviation s = 20. The standard error of the sample mean is:

A) 0.2\
B) 20\
C) 4\
D) 2

**17.** By the Central Limit Theorem, for n ≥ 30 the sample mean is approximately normal with:

A) mean μ and variance σ²/n\
B) mean μ and variance σ²\
C) mean μ/n and variance σ²/n\
D) mean μ and variance σ/√n

**18.** The population is normal, the population variance is unknown and the sample is small. To build a confidence interval for the mean you use:

A) the z-statistic\
B) the t-statistic\
C) the chi-square statistic\
D) no interval is possible

**19.** A back-test uses year-end accounting data to simulate trades made in January of the same year. This is:

A) survivorship bias\
B) data-snooping bias\
C) backfill bias\
D) look-ahead bias

**20.** Stata output: EARNINGS = 0.76 + 1.27·S, where S is years of schooling and earnings are in dollars per hour. The slope means:

A) each extra year of schooling raises hourly earnings by about USD 1.27\
B) a person with no schooling earns USD 0.76 per hour\
C) schooling explains 1.27% of earnings\
D) earnings rise by 1.27% per year of schooling

**21.** In the same regression R² = 0.0855 with N = 500. Which statement is correct?

A) The model is useless because R² is below 0.5\
B) Schooling explains about 8.6% of the variation in earnings\
C) The slope is insignificant\
D) 8.55% of people earn more than predicted

**22.** Under heteroskedasticity the OLS estimators are:

A) biased and inconsistent\
B) unbiased and still BLUE\
C) unbiased, but not BLUE, and the usual standard errors are wrong\
D) biased, but with correct standard errors

**23.** A regression has high R² and a significant F-test, but no individual t-statistic is significant. The most likely problem is:

A) imperfect multicollinearity\
B) autocorrelation\
C) non-normal residuals\
D) an irrelevant variable

**24.** A relevant variable that is correlated with the included regressors is omitted. The OLS estimates are:

A) unbiased but inefficient\
B) unbiased and consistent\
C) biased only in the intercept\
D) biased and inconsistent

**25.** The model includes a lagged dependent variable as a regressor. Which test for autocorrelation should be used?

A) Durbin-Watson\
B) Durbin's h\
C) Jarque-Bera\
D) White

**26.** Which is NOT a problem of the linear probability model?

A) Predicted probabilities can fall outside (0,1)\
B) The errors are heteroskedastic\
C) The coefficients cannot be interpreted directly as changes in probability\
D) R² is a poor measure of fit

**27.** In a logit model a coefficient equals 0.40. Near P = 0.5, the marginal effect on the probability is approximately:

A) 0.40\
B) 0.10\
C) 0.25\
D) 1.60

**28.** Many firms report zero AI spending; the rest report positive amounts. The appropriate model is:

A) Ordered probit\
B) Multinomial logit\
C) Linear probability model\
D) Tobit

**29.** Rf = 4%, E(Rm) = 9%, β = 1.2. By the CAPM the expected return is:

A) 10.0%\
B) 10.8%\
C) 15.0%\
D) 9.0%

**30.** Which factors did Fama and French (1992) add to the market factor?

A) Momentum and profitability\
B) Profitability and investment\
C) Size (SMB) and value (HML)\
D) Inflation and industrial production

## Part B. Open question (10 points)

A researcher estimates the determinants of bank profitability on N = 60 bank-year observations by OLS:

| Variable | Coefficient | Std. error |
|---|---|---|
| const | −2.10 | 1.60 |
| SIZE = ln(total assets) | 0.45 | 0.15 |
| NPL (non-performing loans, %) | −0.12 | 0.03 |
| CAR (equity / assets, %) | 0.08 | 0.06 |

Dependent variable: ROA (%). R² = 0.42. Critical value t(0.025; 56) = 2.003, F(0.05; 3, 56) = 2.77.

a) Write the estimated equation. *(1 point)*

b) Interpret the coefficients on SIZE and NPL in economic terms. *(2 points)*

c) Compute the t-statistics and say which variables are significant at 5%. *(2 points)*

d) Build a 95% confidence interval for the NPL coefficient. *(1 point)*

e) Compute the adjusted R² and the F-statistic for the joint significance of the regressors. What do they tell you? *(2 points)*

f) The data are a panel of banks observed over several years. Which classical assumptions are likely to be violated and how would you fix them? *(2 points)*

## Ответы к части A

| № | Ответ | Почему |
|---|---|---|
| 1 | B | Правило сложения: $0{,}4+0{,}5-0{,}1=0{,}8$. Пересечение вычитаем, иначе считаем его дважды. |
| 2 | C | $E(X)=\sum P_iX_i=0{,}32+0{,}528+1{,}1025+0{,}39=2{,}34$. |
| 3 | A | Байес: $\dfrac{0{,}6\cdot0{,}8}{0{,}6\cdot0{,}8+0{,}4\cdot0{,}3}=\dfrac{0{,}48}{0{,}60}=0{,}8$. Ловушка: 0,48 это совместная вероятность, а не условная. |
| 4 | D | $n(n-1)/2=10\cdot9/2=45$. Ковариация симметрична, поэтому 90 делим на 2. |
| 5 | C | Среднее > медианы > моды: хвост вправо, положительная асимметрия. |
| 6 | B | $CV=\sigma/\bar x$: A $11/60=18{,}3\%$, B $10/70=14{,}3\%$. Меньше CV, стабильнее. |
| 7 | C | Для рангов (порядковых данных) берут Спирмена, Пирсон требует количественных данных. |
| 8 | B | $100\cdot1{,}1^5=161{,}05$. 150 это простой процент, 164,87 это непрерывное начисление. |
| 9 | D | $EAR=(1+0{,}04)^2-1=8{,}16\%$. |
| 10 | A | В момент 4: $PV_4=100/0{,}10=1000$. Дисконтируем 4 года: $1000/1{,}1^4=683$. Ловушка: дисконтировать 5 лет (621). |
| 11 | C | Срок и ликвидность одинаковые, значит разница только в кредитном риске. |
| 12 | B | Биномиальное: $np(1-p)=25\cdot0{,}107\cdot0{,}893=2{,}388$. 2,675 это ожидаемое число дефолтов $np$. |
| 13 | A | $z=(14-8)/4=1{,}5$. |
| 14 | B | Цена не может быть ниже нуля, а рост не ограничен. Если $\ln$-доходность нормальна, цена логнормальна. |
| 15 | C | F это отношение двух независимых $\chi^2$, два параметра df, тест равенства двух дисперсий. В регрессии так проверяют общую значимость. |
| 16 | D | $s_{\bar X}=s/\sqrt n=20/10=2$. |
| 17 | A | ЦПТ: $\bar X\sim N(\mu,\ \sigma^2/n)$ при любом исходном распределении. |
| 18 | B | Дисперсия неизвестна, выборка мала, распределение нормальное: t. У t хвосты толще, интервал шире и осторожнее. |
| 19 | D | Look-ahead: в январе годовой отчёт ещё не опубликован, его нельзя было знать. |
| 20 | A | Наклон в единицах Y на единицу X: +1,27 долл. в час за год учёбы. Константу не интерпретируют: людей с нулём лет учёбы в данных нет. |
| 21 | B | $R^2$ это доля объяснённой дисперсии. Низкий $R^2$ не значит незначимость: $t=1{,}27/0{,}185\approx6{,}8$, $F=46{,}6$. |
| 22 | C | Оценки остаются несмещёнными, но не эффективными (не BLUE), а обычные SE неверны, значит и t-тесты. Лечение: робастные SE или GLS. |
| 23 | A | Классический признак мультиколлинеарности: вместе переменные объясняют много, по отдельности SE раздуты. |
| 24 | D | Пропущенная переменная уходит в ошибку, $E(u\mid x)\ne0$, оценки смещены и несостоятельны. Лишняя переменная, наоборот, даёт только неэффективность. |
| 25 | B | DW смещён к 2, если среди регрессоров есть $Y_{t-1}$. Поэтому h Дарбина (или Breusch-Godfrey). |
| 26 | C | В LPM коэффициент как раз и есть изменение вероятности, это его плюс. Остальные три пункта это его минусы. |
| 27 | B | Правило: $\beta_{logit}\cdot0{,}25$, потому что $P(1-P)=0{,}25$ при $P=0{,}5$. $0{,}4\cdot0{,}25=0{,}1$, то есть +10 п.п. |
| 28 | D | Цензурированная зависимая переменная (много нулей): Tobit. OLS здесь смещён и несостоятелен. |
| 29 | A | $4\%+1{,}2\cdot(9\%-4\%)=10\%$. |
| 30 | C | FF3 (1992): рынок + SMB + HML. Carhart (1997) добавил momentum (UMD), FF5 (2015) RMW и CMA. |

## Образцовый ответ к части B

**a) Уравнение (1 балл)**

$$\widehat{ROA}=-2{,}10+0{,}45\,SIZE-0{,}12\,NPL+0{,}08\,CAR$$

**b) Интерпретация (2 балла)**

- SIZE в логарифме, поэтому рост активов на 1% даёт $+0{,}45/100=0{,}0045$ п.п. ROA. Нагляднее: удвоение активов ($\Delta\ln=0{,}693$) даёт $+0{,}31$ п.п. ROA. Экономика: эффект масштаба, дешевле фондирование, ниже издержки на единицу активов.
- NPL: рост проблемных кредитов на 1 п.п. снижает ROA на 0,12 п.п. при прочих равных. Экономика: резервы под кредиты идут в расходы и съедают прибыль.

**c) t-статистики (2 балла)** $t=\hat\beta/SE$, df $=60-4=56$, критическое 2,003.

| | t | Значим на 5%? |
|---|---|---|
| const | $-2{,}10/1{,}60=-1{,}31$ | нет |
| SIZE | $0{,}45/0{,}15=3{,}00$ | да (p ≈ 0,004) |
| NPL | $-0{,}12/0{,}03=-4{,}00$ | да (p < 0,001) |
| CAR | $0{,}08/0{,}06=1{,}33$ | нет (p ≈ 0,19) |

**d) Доверительный интервал (1 балл)**

$$-0{,}12\pm2{,}003\cdot0{,}03=[-0{,}180;\ -0{,}060]$$

Ноль не входит в интервал, значит NPL значим. Это тот же вывод, что и в пункте c.

**e) Adjusted R² и F (2 балла)**

$$\bar R^2=1-(1-R^2)\frac{n-1}{n-k}=1-0{,}58\cdot\frac{59}{56}=0{,}389$$

$$F=\frac{R^2/(k-1)}{(1-R^2)/(n-k)}=\frac{0{,}42/3}{0{,}58/56}=13{,}5>2{,}77$$

Модель объясняет около 42% разброса ROA (39% с поправкой на число переменных). $H_0$: все три наклона равны нулю, отвергается, то есть регрессоры вместе значимы.

**f) Нарушения предпосылок (2 балла, по 0,5 за пару «проблема + лечение»)**

- Автокорреляция внутри банка: один банк из года в год похож сам на себя. Лечение: кластеризованные по банку SE.
- Гетероскедастичность: у больших и малых банков разный разброс ROA. Тест Breusch-Pagan, лечение робастными SE или GLS.
- Пропущенные переменные: менеджмент, бизнес-модель банка не наблюдаются, а коррелируют с SIZE. Лечение: fixed effects (LSDV / within) и F-тест на значимость эффектов банков.
- Мультиколлинеарность: SIZE и CAR могут коррелировать. Проверка VIF и корреляционной матрицей.

Можно также назвать ненормальность остатков (Jarque-Bera, dummy для выбросов, например банка в кризисе).

**Критерии оценки:** полный балл за пункт даётся за верное число и вывод словами. Половина балла, если формула верна, а в арифметике ошибка. В b) без экономического смысла максимум 1 балл из 2.
