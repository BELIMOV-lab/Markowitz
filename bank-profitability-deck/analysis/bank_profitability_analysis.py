"""
Determinants of Bank Profitability in Kazakhstan, 2018-2025
Quantitative Methods in Finance - empirical analysis (Section 4)

What the script does (in the order used in the paper):
  1. Loads the panel (9 banks x 8 years = 72 observations) and builds EQTA and SIZE.
  2. Descriptive statistics and averages by year.
  3. Pearson correlation matrix with p-values.
  4. Multicollinearity check with Variance Inflation Factors (VIF).
  5. Pooled OLS:  ROA = b0 + b1*EQTA + b2*NPL + b3*SIZE + b4*GDP + b5*RATE + e
       - coefficients from the matrix formula  b = (X'X)^-1 X'y
       - ordinary standard errors and standard errors clustered by bank
  6. Fixed effects model (LSDV = OLS with a dummy for every bank except one),
     plus an F-test of "pooled OLS vs fixed effects".
  7. Simple diagnostic tests on the residuals (Breusch-Pagan, Jarque-Bera)
     and a robustness check without the three extreme observations.
  8. Saves five figures (PNG) and a text file with all results.

Only numpy, pandas, scipy and matplotlib are needed, so every formula is visible.
The same pooled OLS coefficients can be reproduced in Excel with LINEST or
Data -> Data Analysis -> Regression (see the sheet "Excel_OLS_check").

Usage:   python bank_profitability_analysis.py Bank_Profitability_KZ_dataset.xlsx [output_folder]
"""

import sys
import os
import numpy as np
import pandas as pd
from scipy import stats
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

DATA_FILE = sys.argv[1] if len(sys.argv) > 1 else "Bank_Profitability_KZ_dataset.xlsx"
OUT = sys.argv[2] if len(sys.argv) > 2 else "output"
os.makedirs(OUT, exist_ok=True)

# ---------------------------------------------------------------- 1. Data
df = pd.read_excel(DATA_FILE, sheet_name="Data")
df = df.rename(columns={
    "Total assets (bn KZT)": "ASSETS", "Equity (bn KZT)": "EQUITY", "ROA (%)": "ROA",
    "NPL90+ (%)": "NPL", "GDP growth (%)": "GDP", "Base rate (%)": "RATE"})
# EQTA and SIZE are Excel formulas in the file, so we recompute them here
df["EQTA"] = df["EQUITY"] / df["ASSETS"] * 100
df["SIZE"] = np.log(df["ASSETS"])
df["Bank"] = df["Bank"].replace({"Jusan / Alatau City Bank": "Jusan Bank",
                                 "Bereke Bank (ex-Sberbank)": "Bereke Bank"})

Y = "ROA"
XVARS = ["EQTA", "NPL", "SIZE", "GDP", "RATE"]
ALL = [Y] + XVARS
N = len(df)
report = []                      # everything printed is also saved to results.txt


def say(text=""):
    print(text)
    report.append(str(text))


say(f"Observations: {N}, banks: {df.Bank.nunique()}, years: {df.Year.min()}-{df.Year.max()}")

# ---------------------------------------------------------------- 2. Descriptive statistics
desc = df[ALL].agg(["mean", "std", "min", "median", "max"]).T.round(2)
say("\nTable 4. Descriptive statistics")
say(desc.to_string())

by_year = df.groupby("Year").agg(Assets_trn=("ASSETS", lambda s: s.sum() / 1000),
                                 ROA=("ROA", "mean"), EQTA=("EQTA", "mean"),
                                 NPL=("NPL", "mean")).round(2)
say("\nSample averages by year")
say(by_year.to_string())

# ---------------------------------------------------------------- 3. Correlation matrix
corr = df[ALL].corr()
pvals = pd.DataFrame(index=ALL, columns=ALL, dtype=float)
for a in ALL:
    for b in ALL:
        r = corr.loc[a, b]
        t = r * np.sqrt((N - 2) / (1 - r ** 2)) if a != b else np.inf
        pvals.loc[a, b] = 2 * stats.t.sf(abs(t), N - 2)   # t-test of H0: rho = 0
say("\nTable 5. Pearson correlation matrix")
say(corr.round(2).to_string())
say("\np-values of the correlations")
say(pvals.round(3).to_string())


# ---------------------------------------------------------------- helper: OLS by matrix algebra
def ols(y, X, names, groups=None):
    """OLS with b = (X'X)^-1 X'y.
    groups=None  -> ordinary standard errors, s^2 (X'X)^-1, t-test with n-k df
    groups=array -> standard errors clustered by group (sandwich formula with the
                    usual small-sample factor G/(G-1)*(n-1)/(n-k)), t-test with G-1 df"""
    y = np.asarray(y, float)
    X = np.asarray(X, float)
    n, k = X.shape
    XtX_inv = np.linalg.inv(X.T @ X)
    b = XtX_inv @ X.T @ y
    e = y - X @ b
    rss = e @ e
    tss = ((y - y.mean()) ** 2).sum()
    if groups is None:
        V = rss / (n - k) * XtX_inv
        df_t = n - k
    else:
        groups = np.asarray(groups)
        G = len(np.unique(groups))
        meat = np.zeros((k, k))
        for g in np.unique(groups):
            s = X[groups == g].T @ e[groups == g]
            meat += np.outer(s, s)
        V = G / (G - 1) * (n - 1) / (n - k) * XtX_inv @ meat @ XtX_inv
        df_t = G - 1
    se = np.sqrt(np.diag(V))
    t = b / se
    p = 2 * stats.t.sf(np.abs(t), df_t)
    table = pd.DataFrame({"coef": b, "se": se, "t": t, "p": p}, index=names)
    return {"table": table, "resid": e, "fitted": X @ b, "rss": rss,
            "r2": 1 - rss / tss, "adj_r2": 1 - (rss / (n - k)) / (tss / (n - 1)),
            "n": n, "k": k}


def stars(p):
    return "***" if p < 0.01 else "**" if p < 0.05 else "*" if p < 0.10 else ""


# ---------------------------------------------------------------- 4. VIF
say("\nTable 6. Variance inflation factors  (VIF_j = 1 / (1 - R2_j))")
vif = {}
for v in XVARS:
    others = [o for o in XVARS if o != v]
    Xo = np.column_stack([np.ones(N), df[others]])
    r2j = ols(df[v], Xo, ["const"] + others)["r2"]
    vif[v] = 1 / (1 - r2j)
vif = pd.Series(vif).round(2)
say(vif.to_string())

# ---------------------------------------------------------------- 5. Pooled OLS
X_pool = np.column_stack([np.ones(N), df[XVARS]])
names_pool = ["const"] + XVARS
pool_ord = ols(df[Y], X_pool, names_pool)                       # ordinary SE
pool_cl = ols(df[Y], X_pool, names_pool, groups=df["Bank"])     # clustered SE

k = len(XVARS)
F_pool = (pool_cl["r2"] / k) / ((1 - pool_cl["r2"]) / (N - k - 1))
p_F_pool = stats.f.sf(F_pool, k, N - k - 1)
say("\nPooled OLS, ordinary standard errors")
say(pool_ord["table"].round(3).to_string())
say("\nPooled OLS, standard errors clustered by bank (9 clusters, t with 8 df)")
say(pool_cl["table"].round(3).to_string())
say(f"R2 = {pool_cl['r2']:.3f}, adj. R2 = {pool_cl['adj_r2']:.3f}, "
    f"F({k},{N-k-1}) = {F_pool:.2f}, p = {p_F_pool:.4f}")

# ---------------------------------------------------------------- 6. Fixed effects (LSDV)
dummies = pd.get_dummies(df["Bank"], drop_first=True, dtype=float)   # 8 bank dummies
X_fe = np.column_stack([np.ones(N), df[XVARS], dummies])
names_fe = ["const"] + XVARS + list(dummies.columns)
fe = ols(df[Y], X_fe, names_fe, groups=df["Bank"])

# within R2: how much of the variation of ROA *inside* each bank the model explains
y_within = df[Y] - df.groupby("Bank")[Y].transform("mean")
within_r2 = 1 - fe["rss"] / (y_within ** 2).sum()

# F-test H0: all bank intercepts are equal (pooled OLS is enough)
q = dummies.shape[1]
F_fe = ((pool_ord["rss"] - fe["rss"]) / q) / (fe["rss"] / (N - fe["k"]))
p_F_fe = stats.f.sf(F_fe, q, N - fe["k"])

say("\nFixed effects (LSDV), standard errors clustered by bank")
say(fe["table"].loc[XVARS].round(3).to_string())
say(f"R2 (LSDV) = {fe['r2']:.3f}, within R2 = {within_r2:.3f}")
say(f"F-test of bank fixed effects: F({q},{N - fe['k']}) = {F_fe:.2f}, p = {p_F_fe:.4g}")
say("\nBank intercepts relative to the reference bank (" +
    sorted(df.Bank.unique())[0] + ")")
say(fe["table"].loc[list(dummies.columns), ["coef", "p"]].round(2).to_string())

# ---------------------------------------------------------------- 7. Diagnostics and robustness
e = pool_ord["resid"]
aux = ols(e ** 2, X_pool, names_pool)            # Breusch-Pagan: regress e^2 on X
bp_lm = N * aux["r2"]
bp_p = stats.chi2.sf(bp_lm, k)
jb_stat, jb_p = stats.jarque_bera(e)
say("\nResidual diagnostics (pooled OLS)")
say(f"Breusch-Pagan LM = {bp_lm:.2f}, p = {bp_p:.3f}   (H0: constant error variance)")
say(f"Jarque-Bera = {jb_stat:.2f}, p = {jb_p:.4f}       (H0: normally distributed errors)")

outliers = ((df.Bank == "Bereke Bank") & (df.Year == 2022)) | \
           ((df.Bank == "Jusan Bank") & (df.Year.isin([2019, 2020])))
d2 = df[~outliers]
rob = ols(d2[Y], np.column_stack([np.ones(len(d2)), d2[XVARS]]), names_pool, groups=d2["Bank"])
say(f"\nRobustness: pooled OLS without 3 extreme observations (N = {len(d2)})")
say(rob["table"].round(3).to_string())
say(f"R2 = {rob['r2']:.3f}")

# Summary table for the paper
summary = pd.DataFrame({
    "Pooled OLS": [f"{r.coef:.3f}{stars(r.p)} ({r.se:.3f})" for r in pool_cl["table"].loc[XVARS].itertuples()],
    "Fixed effects": [f"{r.coef:.3f}{stars(r.p)} ({r.se:.3f})" for r in fe["table"].loc[XVARS].itertuples()],
    "Pooled, no outliers": [f"{r.coef:.3f}{stars(r.p)} ({r.se:.3f})" for r in rob["table"].loc[XVARS].itertuples()],
}, index=XVARS)
say("\nTable 7. Regression results (clustered SE in brackets; * p<0.10, ** p<0.05, *** p<0.01)")
say(summary.to_string())

# ---------------------------------------------------------------- 8. Figures
BLUE, ORANGE, AQUA, GREY, INK = "#257de0", "#f47230", "#00b894", "#9a9a9a", "#333333"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 10, "axes.edgecolor": "#bbbbbb",
                     "axes.labelcolor": INK, "xtick.color": INK, "ytick.color": INK,
                     "axes.spines.top": False, "axes.spines.right": False,
                     "axes.grid": True, "grid.color": "#e6e6e6", "grid.linewidth": 0.8,
                     "axes.axisbelow": True, "savefig.dpi": 200, "savefig.bbox": "tight"})
years = by_year.index.values

# Figure 1: sector averages by year (three panels, one scale each)
fig, axes = plt.subplots(1, 3, figsize=(10, 3.2))
for ax, col, color, title in zip(axes, ["ROA", "NPL", "EQTA"], [BLUE, ORANGE, AQUA],
                                 ["Mean ROA, %", "Mean NPL90+, %", "Mean equity-to-assets, %"]):
    ax.plot(years, by_year[col], color=color, lw=2, marker="o", ms=5)
    ax.set_title(title, fontsize=10, loc="left", color=INK)
    ax.set_xticks(years)
    ax.set_xticklabels([str(y)[2:] for y in years])
    for yy, v in zip(years[[0, -1]], by_year[col].values[[0, -1]]):
        ax.annotate(f"{v:.1f}", (yy, v), textcoords="offset points", xytext=(0, 8),
                    ha="center", fontsize=8, color=INK)
axes[0].set_ylim(0, 5)
axes[1].set_ylim(0, 12)
axes[2].set_ylim(0, 16)
fig.tight_layout()
fig.savefig(f"{OUT}/fig1_trends_by_year.png")
plt.close(fig)

# Figure 2: ROA heatmap bank x year
order = df.groupby("Bank")["ROA"].mean().sort_values(ascending=False).index
heat = df.pivot(index="Bank", columns="Year", values="ROA").loc[order]
fig, ax = plt.subplots(figsize=(8, 4.2))
im = ax.imshow(heat.values, cmap="Blues", vmin=-1, vmax=10, aspect="auto")
ax.set_xticks(range(len(heat.columns)), heat.columns)
ax.set_yticks(range(len(heat.index)), heat.index)
ax.grid(False)
for i in range(heat.shape[0]):
    for j in range(heat.shape[1]):
        v = heat.values[i, j]
        ax.text(j, i, f"{v:.1f}", ha="center", va="center", fontsize=8.5,
                color="white" if v > 6 else INK)
ax.set_title("ROA, % (banks sorted by average ROA)", loc="left", fontsize=10, color=INK)
for s in ax.spines.values():
    s.set_visible(False)
fig.tight_layout()
fig.savefig(f"{OUT}/fig2_roa_heatmap.png")
plt.close(fig)

# Figure 3: correlation matrix
fig, ax = plt.subplots(figsize=(5.2, 4.4))
im = ax.imshow(corr.values, cmap="RdBu_r", vmin=-1, vmax=1)
ax.set_xticks(range(len(ALL)), ALL)
ax.set_yticks(range(len(ALL)), ALL)
ax.grid(False)
for i in range(len(ALL)):
    for j in range(len(ALL)):
        r = corr.values[i, j]
        mark = "" if i == j else stars(pvals.values[i, j])
        ax.text(j, i, f"{r:.2f}{mark}", ha="center", va="center", fontsize=8,
                color="white" if abs(r) > 0.6 else INK)
fig.colorbar(im, ax=ax, shrink=0.8)
ax.set_title("Pearson r; * p<0.10, ** p<0.05, *** p<0.01", loc="left", fontsize=9, color=INK)
fig.tight_layout()
fig.savefig(f"{OUT}/fig3_correlation_matrix.png")
plt.close(fig)

# Figure 4: ROA against each hypothesis variable with the simple OLS line
fig, axes = plt.subplots(1, 3, figsize=(10, 3.3), sharey=True)
labels = {"EQTA": "Equity / assets, % (H1)", "NPL": "NPL90+, % (H2)", "SIZE": "ln(total assets) (H3)"}
for ax, v in zip(axes, ["EQTA", "NPL", "SIZE"]):
    ax.scatter(df[v], df[Y], s=22, color=BLUE, alpha=0.75, edgecolor="white", linewidth=0.6)
    slope, intercept, r, p, _ = stats.linregress(df[v], df[Y])
    xs = np.linspace(df[v].min(), df[v].max(), 50)
    ax.plot(xs, intercept + slope * xs, color=ORANGE, lw=2)
    ax.set_xlabel(labels[v])
    ax.set_title(f"r = {r:.2f}, p = {p:.3f}", fontsize=9, loc="left", color=INK)
axes[0].set_ylabel("ROA, %")
fig.tight_layout()
fig.savefig(f"{OUT}/fig4_scatter_hypotheses.png")
plt.close(fig)

# Figure 5: residuals vs fitted values (pooled OLS)
fig, ax = plt.subplots(figsize=(6, 3.6))
is_kaspi = (df.Bank == "Kaspi Bank").values
ax.scatter(pool_ord["fitted"][~is_kaspi], pool_ord["resid"][~is_kaspi], s=22, color=BLUE,
           alpha=0.75, edgecolor="white", linewidth=0.6, label="Other banks")
ax.scatter(pool_ord["fitted"][is_kaspi], pool_ord["resid"][is_kaspi], s=30, color=ORANGE,
           edgecolor="white", linewidth=0.6, label="Kaspi Bank (all 8 years above zero)")
ax.axhline(0, color=GREY, lw=1)
i = int(np.argmin(pool_ord["resid"]))
ax.annotate(f"{df.Bank.iloc[i]} {df.Year.iloc[i]}", (pool_ord["fitted"][i], pool_ord["resid"][i]),
            textcoords="offset points", xytext=(8, -2), fontsize=8, color=INK)
ax.legend(frameon=False, fontsize=8, loc="lower right")
ax.set_xlabel("Fitted ROA, %")
ax.set_ylabel("Residual, p.p.")
fig.tight_layout()
fig.savefig(f"{OUT}/fig5_residuals.png")
plt.close(fig)

with open(f"{OUT}/results.txt", "w", encoding="utf-8") as f:
    f.write("\n".join(report))
say(f"\nSaved figures and results.txt to '{OUT}/'")
