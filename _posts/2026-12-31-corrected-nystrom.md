---
layout: post
title: "Correcting Nyström Eigenvalues from the Same Sketch"
date: 2026-12-31 12:00:00 -0500
description: Why randomized Nyström sketches underestimate leading eigenvalues, and how one equation per eigenvalue estimates the missing part without another product with the matrix.
tags:
  - statistics
  - machine-learning
  - randomized-numerical-linear-algebra
  - nystrom-approximation
  - eigenvalue-estimation
  - bias-correction
  - anti-shrinkage
categories:
  - research
display_tags: [anti-shrinkage, nystrom-approximation, eigenvalue-estimation, bias-correction]
giscus_comments: false
---

<link rel="stylesheet" href="{{ '/assets/css/blog-post.css' | relative_url }}">

[Code](https://github.com/pengzhaostat/hidden-row-nystrom) · [Interactive Research Highlight]({{ '/research/' | relative_url }}#corrected-nystrom-highlight) · arXiv link forthcoming

Kernel methods and principal component analysis often need only a few leading eigenvalues of a large positive semidefinite matrix. Randomized Nyström approximation estimates them from a sketch, one block of products with random vectors. This takes a single pass over the data.

Nyström approximation systematically underestimates these eigenvalues. Averaging many sketches reduces the variance, but every sketch errs in the same direction, so the bias remains.

In our new paper, _Improving Eigenvalue Estimates from Randomized Nyström Sketches_, we estimate the missing part of each eigenvalue from the same sketch. This works because we choose the **distribution of the random vectors**. Each leading eigenvalue has **its own equation**, and the sketch already contains every number that the equation needs. The corrections keep the computed eigenvectors and use no further product with the matrix.

## How much a sketch misses

<p>Let \(A\) have eigenvalues \(\theta_1\ge\theta_2\ge\cdots\ge0\). We draw a random start \(\Omega\), a matrix with \(m\) columns of independent standard normal entries, and compute the sketch \(A\Omega\). The Nyström approximation is</p>

<div class="blog-equation">\[\widehat{A}=A\Omega\,(\Omega^{\top}A\Omega)^{-1}(A\Omega)^\top.\]</div>

<p>It satisfies \(0\preceq\widehat{A}\preceq A\), so its \(i\)th eigenvalue \(\ell_i\) is never larger than \(\theta_i\). We call \(\theta_i-\ell_i\) the <strong>deficit</strong>.</p>

<p>Figure 1 shows a typical kernel matrix from our experiments. On average, ordinary Nyström with \(m=48\) columns recovers 88 percent of the largest eigenvalue but only 38 percent of the twentieth. Both corrections, explained below, stay close to the true values.</p>

<figure class="blog-figure">
  <picture>
    <source media="(max-width: 560px)" srcset="{{ '/assets/img/corrected-nystrom-typical-mobile.png' | relative_url }}">
    <img src="{{ '/assets/img/corrected-nystrom-typical.png' | relative_url }}" alt="Ordinary Nyström falls from 88 to 38 percent of the true eigenvalues. Both corrections stay close to them." width="2280" height="825" loading="lazy">
  </picture>
  <figcaption><strong>Figure 1. Twenty leading eigenvalues of a Gaussian kernel matrix of order 5,000 from one pass with 48 columns.</strong> (a) Means over 64 random starts for ordinary Nyström and the size-matched equation. (b) Means divided by the true eigenvalues, with the 5th to 95th percentile range.</figcaption>
</figure>

## The hidden row

<p>Let \(u_1,u_2,\dots\) be the eigenvectors of \(A\). In this basis the random start has one independent standard Gaussian row \(\omega_j^\top=u_j^\top\Omega\) for each eigenvector. Row \(i\) is hidden because we do not know \(u_i\).</p>

<p>Now delete row 1 and put it back (Figure 2). Without it, the sketch has no information about \(\theta_1\). With it, the value \(\ell_1\) appears and the other values hardly move.</p>

<figure class="blog-figure">
  <picture>
    <source media="(max-width: 560px)" srcset="{{ '/assets/img/corrected-nystrom-hidden-row-mobile.png' | relative_url }}">
    <img src="{{ '/assets/img/corrected-nystrom-hidden-row.png' | relative_url }}" alt="Nyström values without and with row 1. The row adds one value and leaves the others almost unchanged." width="2280" height="675" loading="lazy">
  </picture>
  <figcaption><strong>Figure 2. Delete row 1 and put it back.</strong> (a) The first rows of the random start in the eigenbasis. Darker cells have larger absolute values. (b) Nyström values of one sketch of the matrix in Figure 1, without and with the hidden row.</figcaption>
</figure>

<p>Putting any row \(i\) back changes the Nyström eigenvalue problem by a term of rank one. This gives the secular equation</p>

<div class="blog-equation">\[\theta_i(\theta_i-\ell_i)\;\omega_i^\top\mathcal{X}\,\omega_i=1,\]</div>

<p>where \(\mathcal{X}\) depends on the other rows and on \(\ell_i\). Secular equations for rank-one changes are classical (<a href="https://doi.org/10.1137/1015032">Golub</a>; <a href="https://doi.org/10.1016/S0898-1221(03)90229-X">Elhay, Golub and Ram</a>). Here we observe \(\ell_i\) after the change and solve for \(\theta_i\).</p>

## One equation per eigenvalue

<p>The quadratic form \(\omega_i^\top\mathcal{X}\omega_i\) is unknown, but for a Gaussian row it is close to the trace of \(\mathcal{X}\). The lower Nyström eigenpairs estimate this trace by</p>

<div class="blog-equation">\[S_1=\sum_{k>i+1}\frac{\|c_k\|^2}{\ell_i-\ell_k},\]</div>

<p>where \(c_k\) solves \((A\Omega)^{\top}A\Omega\,c_k=\ell_k\,\Omega^{\top}A\Omega\,c_k\) with \(c_k^{\top}\Omega^{\top}A\Omega\,c_k=1\). We leave out the next pair, \(k=i+1\), because a small gap \(\ell_i-\ell_{i+1}\) would dominate the sum. The <strong>unit equation</strong> and its solution are</p>

<div class="blog-equation">\[\begin{gathered}t\,(t-\ell_i)\,S_1=1,\\\widehat\theta_i=\tfrac12\Bigl(\ell_i+\sqrt{\ell_i^2+4/S_1}\,\Bigr).\end{gathered}\]</div>

<p>The random error acts <strong>only on the deficit</strong>. If \(\rho_i\) is the ratio of the quadratic form to \(S_1\), then</p>

<div class="blog-equation">\[|\widehat\theta_i-\theta_i|\le|\rho_i-1|\,(\theta_i-\ell_i).\]</div>

<p>When \(\rho_i\) is off by 20 percent, at most a fifth of the deficit remains. In Figure 3(a) the quadratic form is 18 percent below its estimated trace. The ordinary value misses 14 percent of the largest eigenvalue, and the unit estimate misses 2 percent.</p>

<figure class="blog-figure">
  <picture>
    <source media="(max-width: 560px)" srcset="{{ '/assets/img/corrected-nystrom-equation-mobile.png' | relative_url }}">
    <img src="{{ '/assets/img/corrected-nystrom-equation.png' | relative_url }}" alt="The unit equation for one sketch, and estimates of the largest eigenvalue from 64 sketches." width="2280" height="795" loading="lazy">
  </picture>
  <figcaption><strong>Figure 3. The largest eigenvalue of the matrix in Figure 1.</strong> (a) Left side of the equation for one sketch. The dashed curve uses the exact quadratic form and reaches one at the true eigenvalue. The black segment is the deficit, and the blue segment is the error that remains. (b) Each mark is one sketch, and the bars show the means.</figcaption>
</figure>

## Cancelling the random length

<p>One source of this error is the random length of the hidden row. The variable \(\|\omega_i\|^2/m\) has mean one and standard deviation \(\sqrt{2/m}\), about 20 percent for \(m=48\).</p>

<p>The sketch also contains the Rayleigh quotient \(R_i\) of the trial vector \(\Omega c_i\). It gives a second identity for the same row. The random length enters both sides and cancels. This leads to the <strong>size-matched equation</strong></p>

<div class="blog-equation">\[t\,(t-\ell_i)\,(R_iS_3-S_2)=(t-R_i)\,S_1,\]</div>

<p>where \(S_2\) and \(S_3\) are two more sums over the lower eigenpairs. In Figure 3(b), the root mean squared error is 12 percent for ordinary Nyström, 2.4 percent for the unit equation and 0.9 percent for size matching.</p>

We recommend size matching for a list of leading eigenvalues. It gives more weight to nearby lower eigenvalues, so the unit equation can be more accurate when the next eigenvalue is close. In Figure 1(b), size matching has the smaller spread for the first six eigenvalues and the unit equation for the others.

## What we can prove

<p>For a one-pass Gaussian sketch and a fixed number of leading eigenvalues, the mean squared error of both corrections is at most \(C/m\) times that of ordinary Nyström under conditions on the lower eigenvalues. The main one is a broad tail: their sum is spread over many more than \(m\) of them. Under explicit conditions, the same rate holds for any fixed number of block Krylov passes on spectra with polynomial decay or a broad tail.</p>

The result needs no gap between the leading eigenvalues, which may even coincide. For one pass it also covers weak signals, where ordinary Nyström misses most of an eigenvalue. In one such example, its relative mean squared error tends to one as the matrix and the sketch grow, while that of both corrections tends to zero.

## Accuracy at a fixed cost

We tested the corrections on 267 matrices, most of them kernel matrices from public data sets.

- After one pass with 48 columns, size matching left at most about one percent of the squared loss of ordinary Nyström, pooled over each group of matrices.
- With 48 columns it was more accurate than ordinary Nyström with 192 columns in 417 of 434 cases with slow or moderate spectral decay and in 119 of 208 cases with fast decay.
- For a kernel matrix with 59,535 rows, one pass took about eight seconds. Both corrections of twenty eigenvalues took three milliseconds.

If another pass is affordable, our tests favor taking it and correcting the final sketch. The corrected values can exceed the true eigenvalues, so keep the ordinary values when a guaranteed lower bound is essential.

## Using the code

```python
from hidden_row import Sketch

sketch = Sketch(lambda V: A @ V, Omega)
sketch.corrected(10)  # ten leading eigenvalues
```

The method needs only NumPy and SciPy. The [repository](https://github.com/pengzhaostat/hidden-row-nystrom) also reproduces every table and figure of the paper.
