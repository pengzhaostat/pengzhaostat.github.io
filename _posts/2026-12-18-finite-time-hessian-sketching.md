---
layout: post
title: "Debiasing Hessian Sketches with Finite-Time Gradient Flow"
date: 2026-12-18 23:30:00 -0500
description: Why averaging leaves a directional bias in small Hessian sketches and how finite-time filtering reduces the loss from second to fourth order under a spectral separation condition.
tags:
  - statistics
  - machine-learning
  - optimization
  - random-matrix-theory
  - spectral-regularization
  - anti-shrinkage
  - hessian-sketching
categories:
  - research
display_tags: [anti-shrinkage, optimization, spectral-regularization, hessian-sketching]
giscus_comments: false
---

<link rel="stylesheet" href="{{ '/assets/css/blog-post.css' | relative_url }}">

[ICLR 2027 entry]({{ '/publications/' | relative_url }}#subedi2027finite) · [arXiv](https://arxiv.org/abs/2612.31865) · [OpenReview](https://openreview.net/forum?id=JUYVGVqVvZ) · [Code](https://github.com/pengzhaostat/finite-time-hessian-sketching)

In distributed Hessian sketching, each worker uses an independent sketch of the Hessian to compute an approximate Newton direction. The server averages these directions.

Averaging reduces variance. But the expected direction is the same whether we have one worker or a thousand. Any systematic error introduced by a small sketch persists.

In our ICLR 2027 paper, _Finite-Time Hessian Sketching Below the Effective-Dimension Threshold_, Nischal Subedi, Iryna Snahoshchenko and I study how to correct this bias when memory limits the sketch size on each worker.

**Below a critical sketch size, finite-time gradient flow gives a better mean direction than any stable shifted inverse** whenever the limiting Newton energy spans more than one eigenvalue. With additional spectral separation, one shift and one stopping time reduce the loss from second to fourth order, up to logarithmic factors.

## Two thresholds for the sketch size

<p>Let \(H\) be the Hessian of the loss, \(\lambda>0\) the regularization parameter, and \(g\) the gradient of the regularized objective. The Newton direction is \(d_\star=(H+\lambda I)^{-1}g\). Each worker draws an \(m\times d\) matrix \(S\) with independent \(N(0,1/m)\) entries and computes</p>

<div class="blog-equation">
\[
D=S^\top(SHS^\top+\alpha I)^{-1}Sg.
\]
</div>

The worker can adjust its local regularization to compensate for sketching bias. This is the basis of debiasing methods developed by [Dereziński et al.](https://arxiv.org/abs/2007.01327) and [Romanov et al.](https://arxiv.org/abs/2410.01374).

A stable shift keeps the shifted sketched Hessian positive definite with a margin. For negative shifts, we use a positive fallback if a finite sketch violates this condition.

<p>As \(d\) and \(m\) grow proportionally, a result of <a href="https://arxiv.org/abs/2211.03751">LeJeune et al.</a> relates the local shift \(\alpha\) to the effective regularization \(\kappa\) of the limiting mean inverse \((H+\kappa I)^{-1}\). Writing \(h_i\) for the eigenvalues of \(H\), define</p>

<div class="blog-equation">
\[
d_k(u)=\sum_i\left(\frac{h_i}{h_i+u}\right)^k.
\]
</div>

<p>The shift map and its derivative are</p>

<div class="blog-equation">
\[
\alpha=\ell(\kappa)=\kappa\left(1-\frac{d_1(\kappa)}m\right),
\quad
\ell'(\kappa)=1-\frac{d_2(\kappa)}m.
\]
</div>

<p>These expressions give two distinct thresholds. Below the effective dimension \(d_1(\lambda)\), recovering \(\kappa=\lambda\) requires a negative shift. Below \(d_2(\lambda)\), even a stable negative shift cannot recover it.</p>

<p>The reason is that the stable inverse follows the increasing branch of \(\ell\). This branch starts at the <em>fold</em> \(\mu_0\), defined by \(d_2(\mu_0)=m\). When \(m&lt;d_2(\lambda)\), every stable shift gives \(\kappa>\mu_0>\lambda\).</p>

## Why the bias affects the direction

<p>At eigenvalue \(h\), the mean sketched inverse multiplies the Newton coordinate by</p>

<div class="blog-equation">
\[
r_\kappa(h)=\frac{h+\lambda}{h+\kappa}.
\]
</div>

<p>When \(\kappa>\lambda\), smaller eigenvalues receive more attenuation. A single step size cannot correct this.</p>

<p>With response \(r\), the fraction of the quadratic gap left after the best step along the mean direction is</p>

<div class="blog-equation">
\[
R_\infty=\frac{\operatorname{Var}_w(r)}{\mathbb E_w[r^2]},
\qquad
w_i\propto\frac{g_i^2}{h_i+\lambda}.
\]
</div>

<p>Here \(g_i\) is the gradient coordinate in the Hessian eigenbasis. Its weight \(w_i\) gives its share of the Newton decrease. When \(m&lt;d_2(\lambda)\), the limiting loss of \(r_{\mu_0}\) is the stable-inverse floor. It is positive if the limiting Newton energy spans several eigenvalues.</p>

## Finite time improves the response across the spectrum

<p>Finite-time Hessian sketching (FT) runs gradient flow on the shifted sketched quadratic from zero. At time \(t\), a sketched eigenvalue \(b\) receives the weight</p>

<div class="blog-equation">
\[
h_{\alpha,t}(b)=\int_0^t e^{-(b+\alpha)s}\,ds.
\]
</div>

<p>For any finite \(t>0\), this weight is positive even when \(b+\alpha\) is negative. At \(b+\alpha=0\), it equals \(t\). We can therefore use shifts beyond the stability range of an inverse.</p>

<p>Let \(a_-\) be the lower edge of the limiting sketched spectrum and set \(\alpha_t=-a_--1/t\). Below the fold, Proposition 3.3 gives</p>

<div class="blog-equation">
\[
R_{\mathrm{FT}}(t)=R_{\mathrm{floor}}-\frac{c_w}{\sqrt t}+o(t^{-1/2}).
\]
</div>

<p>For any compactly supported distribution of Newton energy on multiple eigenvalues, \(c_w>0\). For sufficiently large finite \(t\), FT therefore improves on every stable shifted inverse, even when all the energy is in the tail.</p>

<p>To first order, FT reduces the effective regularization below \(\mu_0\), helping the smallest eigenvalues most.</p>

<p>With \(q\) independent workers, the variance term scales as \(1/q\). Figure 1 compares FT with the zero-shift inverse (\(\alpha=0\)) and a near-edge inverse (\(\alpha=-8a_-/9\)). I use the FT formulas below without tuning.</p>

At 16 workers, FT and the near-edge inverse leave 6.65% and 6.59% of the gap. At 1,024 workers, FT leaves **0.141%, below the 0.158% asymptotic floor for stable inverses.** The near-edge inverse leaves 1.005%.

<figure class="blog-figure">
  <picture>
    <source media="screen and (max-width: 560px)" srcset="{{ '/assets/img/ft-workers-mobile.png' | relative_url }}">
    <img src="{{ '/assets/img/ft-workers.png' | relative_url }}" alt="The response ratio of the averaged direction is 1.01 for FT, 0.92 for the near-edge inverse and 0.84 for zero shift. The Newton target is 1. At 256 workers FT has the smallest loss." width="2520" height="792" style="width:100%;height:auto" loading="lazy">
  </picture>
  <figcaption><strong>Figure 1. Eight leading modes share all Newton energy equally.</strong> The head and tail are log-spaced on \([1/8,1]\) and \([1/640,1/40]\), with \(m=40\) and \(\lambda=\mu_0/4\). (a) Each dot is a worker’s mean response on the smaller four divided by its mean on all eight. Bars use 32,768 workers. (b) Loss includes all 640 coordinates. The dotted line shows the asymptotic floor.</figcaption>
</figure>

## From second- to fourth-order loss

<p>I chose the spectrum in Figure 1 to illustrate Theorem 3.2. The gradient lies on leading eigenvalues separated from a tail of high effective rank. Let \(\theta_{\min}\) be the smallest of these leading eigenvalues and define \(\zeta=\mu_0/\theta_{\min}\).</p>

At the boundary of stability the response is

<div class="blog-equation">
\[
r_{\mu_0}(\theta)=1-\frac{\mu_0-\lambda}{\theta+\mu_0}.
\]
</div>

<p>For distinct leading eigenvalues in fixed proportions, with nonvanishing Newton weights and \(\lambda\leq\rho\mu_0\) for fixed \(\rho&lt;1\), the responses differ by order \(\zeta\). Their variance is therefore of order \(\zeta^2\).</p>

<p>Sketching shifts each leading eigenvalue \(\theta\) to approximately \(\theta+a\), where \(a=\lim_{d\to\infty}\operatorname{tr}(H_{\mathrm{tail}})/m\). Since the leading displacement is common to all of them, the theorem prescribes a single pair of parameters.</p>

<div class="blog-equation">
\[
\alpha=\lambda-a,
\qquad
t=\frac{2\log(1/\zeta)}{\theta_{\min}}.
\]
</div>

<p>The shift cancels the common displacement. Since \(a-a_-\geq2\mu_0\), it lies beyond the stability limit of a shifted inverse. At the chosen time, the stopping error on each outlier is at most \(e^{-\theta_{\min}t}=\zeta^2\).</p>

<p>When the tail eigenvalues are at most \(\mu_0\) and \(\zeta\leq1/4\), only \(O(\zeta^2)\) of each leading direction's spectral weight lies outside its sketched outlier. Controlling the growth of this remaining component gives the uniform bound</p>

<div class="blog-equation">
\[
\sup_{\theta}\left|r_{\mathrm{FT}}(\theta)-1\right|
=O\!\left(\zeta^2\log(1/\zeta)\right).
\]
</div>

**The fourth-order gain follows because the directional loss is quadratic in the response error.**

<div class="blog-equation">
\[
\inf_{\mathrm{stable}}R_\infty=\Theta(\zeta^2),
\quad
R_{\infty,\mathrm{FT}}=O\!\left(\zeta^4\log^2(1/\zeta)\right).
\]
</div>

<figure class="blog-figure">
  <img src="{{ '/assets/img/ft-directional-loss.png' | relative_url }}" alt="Across 64 leading eigenvalues the finite-time response varies less than the stable boundary response. Finite-time loss is lower for flat, geometric and power-law tails." width="2160" height="960" loading="lazy">
  <figcaption><strong>Figure 2. One shift and stopping time for 64 leading eigenvalues.</strong> I evaluated the limiting formulas on 64 log-spaced eigenvalues from 0.5 to 4 with equal Newton weights. The left panel shows the responses after the best common rescaling for a flat tail at \(d/m=256\). The right panel compares three tail spectra at \(d/m=64,256,1024\), with \(a=1\) and \(\lambda=\mu_0/4\). The ratio of stable to FT loss ranges from 6.3 to 13.3.</figcaption>
</figure>

The gain is sensitive to the distribution of Newton energy. At 256 workers in Figure 1, FT leaves 0.48% of the gap and the near-edge inverse leaves 1.29%. When I move **5% of the Newton energy into the tail** and keep both filters fixed, the losses rise to 3.09% and 4.12%, respectively.

Early stopping is commonly used to increase regularization. Here, we combine early stopping with a negative shift to reduce the implicit regularization from sketching below what any stable shifted inverse can achieve.
