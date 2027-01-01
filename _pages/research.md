---
layout: page
title: Research
permalink: /research/
nav: true
nav_order: 1
---

<link rel="stylesheet" href="{{ '/assets/css/research-highlight.css' | relative_url }}">

## High-dimensional statistics and implicit regularization

High-dimensional procedures regularize not only through explicit penalties, but also through sampling geometry, spectral truncation, and finite-time optimization. I study when these mechanisms attenuate recoverable signal, how to quantify the corresponding variance price, and when deattenuation or anti-shrinkage improves prediction. A recent direction is randomized numerical linear algebra, where Nyström approximations from small random sketches attenuate the leading eigenvalues of large matrices.

<section class="research-highlight rh-nystrom" id="corrected-nystrom-highlight" aria-labelledby="rh-nystrom-title">
  <header class="rh-header">
    <p class="rh-kicker">Research Highlight · Preprint</p>
    <h2 id="rh-nystrom-title">Improving Eigenvalue Estimates from Randomized Nyström Sketches</h2>
    <p class="rh-takeaway">Randomized Nyström sketches systematically underestimate the leading eigenvalues of a large matrix. The matrix is fixed, but the random vectors used for the sketch come from a distribution that we choose. Corrected Nyström uses this <strong>known distribution</strong> to form one <strong>estimating equation</strong> for each leading eigenvalue. Each equation estimates the missing part of its eigenvalue from the same sketch, with no further product with the matrix.</p>
    <div class="rh-actions" aria-label="Research links">
      <span class="rh-button is-disabled">arXiv</span>
      <a class="rh-button" href="https://github.com/pengzhaostat/hidden-row-nystrom" target="_blank" rel="noopener noreferrer">Code</a>
      <a class="rh-button" href="{{ '/blog/2026/corrected-nystrom/' | relative_url }}">Blog post</a>
    </div>
  </header>

  <div class="rh-background">
    <h3>Why Nyström sketches underestimate the eigenvalues</h3>
    <p>Kernel methods and principal component analysis often need only a few leading eigenvalues \(\theta_1\ge\theta_2\ge\cdots\) of a large positive semidefinite matrix \(A\). Randomized Nyström approximation draws a Gaussian random start \(\Omega\) with \(m\) columns, computes the sketch \(A\Omega\) in one pass over the data, and forms</p>
    <p class="rh-background-equation">\[\widehat A=A\Omega\,(\Omega^\top A\Omega)^{-1}(A\Omega)^\top,\qquad 0\preceq\widehat A\preceq A.\]</p>
    <p>The second relation implies that the \(i\)th eigenvalue \(\ell_i\) of \(\widehat A\) is never larger than \(\theta_i\). We call \(\theta_i-\ell_i\) the <strong>deficit</strong>. Averaging independent sketches reduces the variance but leaves this bias.</p>
  </div>

  <figure class="rh-figure">
    <figcaption><strong>Figure A. Twenty leading eigenvalues of a kernel matrix from one pass.</strong> The Gaussian kernel matrix has order 5,000 and the sketch has 48 columns. (a) Means over 64 random starts for ordinary Nyström and the size-matched equation. (b) Means divided by the true eigenvalues, with the 5th to 95th percentile range. Ordinary Nyström recovers on average 88 percent of the largest eigenvalue and 38 percent of the twentieth.</figcaption>
    <picture>
      <source media="(max-width: 560px)" srcset="{{ '/assets/img/corrected-nystrom-typical-mobile.png' | relative_url }}">
      <img src="{{ '/assets/img/corrected-nystrom-typical.png' | relative_url }}" alt="Ordinary Nyström estimates lie below the true eigenvalues, from 88 percent of the first to 38 percent of the twentieth. The means of both corrected estimates stay close to the true values." width="2280" height="825" loading="lazy">
    </picture>
  </figure>

  <ol class="rh-steps" aria-label="Three steps of the correction">
    <li><span class="rh-step-number">1</span><div><strong>Hide one row.</strong><p>In the eigenbasis of \(A\), the random start has one Gaussian row for each eigenvector. Row \(i\) is hidden because its eigenvector is unknown.</p></div></li>
    <li><span class="rh-step-number">2</span><div><strong>Solve one equation.</strong><p>Deleting row \(i\) and putting it back gives a secular equation between \(\ell_i\) and \(\theta_i\). Its quadratic form in the hidden row is replaced by a trace, which the lower Nyström eigenpairs estimate.</p></div></li>
    <li><span class="rh-step-number">3</span><div><strong>Cancel the random length.</strong><p>Each \(\ell_i\) has a trial vector, and its Rayleigh quotient gives a second identity. The random length of the hidden row enters both sides and cancels.</p></div></li>
  </ol>

  <figure class="rh-figure">
    <figcaption><strong>Figure B. Delete row 1 and put it back.</strong> (a) The first rows of the random start in the eigenbasis, with the hidden row in orange. (b) Nyström values of one sketch of the matrix in Figure A, without and with this row. The row adds the value \(\ell_1\) and hardly moves the others. The secular equation determines the deficit \(\theta_1-\ell_1\).</figcaption>
    <picture>
      <source media="(max-width: 560px)" srcset="{{ '/assets/img/corrected-nystrom-hidden-row-mobile.png' | relative_url }}">
      <img src="{{ '/assets/img/corrected-nystrom-hidden-row.png' | relative_url }}" alt="Left: rows of a random matrix, the first one in orange. Right: three lines with the true eigenvalues, the Nyström values without row 1 and the Nyström values with row 1. Adding row 1 creates one new value at 0.86 times the largest eigenvalue and leaves the other values almost unchanged." width="2280" height="675" loading="lazy">
    </picture>
  </figure>

  <div class="rh-common-spike">
    <p>The random error acts <strong>only on the deficit</strong>. The corrected eigenvalue is the solution \(t>\ell_i\) of one equation. For one pass,</p>
    <div class="rh-equation-grid" aria-label="Exact equation and the two corrections">
      <div><span>Exact secular equation</span>\[\theta_i(\theta_i-\ell_i)\,\omega_i^\top\mathcal X\omega_i=1\]</div>
      <div><span>Unit equation</span>\[t\,(t-\ell_i)\,S_1=1\]</div>
      <div><span>Size-matched equation</span>\[t\,(t-\ell_i)(R_iS_3-S_2)=(t-R_i)S_1\]</div>
    </div>
    <p>Here \(\omega_i\) is the hidden row, \(\mathcal X\) depends on the other rows and \(\ell_i\), \(R_i\) is the Rayleigh quotient, and \(S_1,S_2,S_3\) are sums over the lower Nyström eigenpairs. If \(\rho_i\) is the ratio of the quadratic form to \(S_1\), the unit estimate satisfies</p>
    <p class="rh-background-equation">\[|\widehat\theta_i-\theta_i|\le|\rho_i-1|\,(\theta_i-\ell_i).\]</p>
    <p>When \(\rho_i\) is off by 20 percent, at most a fifth of the deficit remains.</p>
  </div>

  <figure class="rh-figure" data-nystrom-demo data-source="{{ '/assets/json/corrected-nystrom-sketches.json' | relative_url }}">
    <figcaption><strong>Figure C. The unit equation on stored sketches.</strong> (a) Left side of the equation for one sketch of the matrix in Figure A. The blue curve reaches one at the unit estimate. The dashed curve uses the exact quadratic form and reaches one at the true eigenvalue. The thick segment on the axis is the deficit, and the blue segment is the error that remains. (b) Each mark is one sketch, and the bars show the means.<span hidden> The large marks belong to the chosen sketch.</span></figcaption>
    <div class="rh-controls" aria-label="Choice of the sketch and the eigenvalue" hidden>
      <label for="rh-sketch">Sketch <output id="rh-sketch-value" for="rh-sketch">1</output></label>
      <input id="rh-sketch" type="range" min="1" max="64" step="1" value="1">
      <label for="rh-index">Eigenvalue <output id="rh-index-value" for="rh-index">1</output></label>
      <input id="rh-index" type="range" min="1" max="20" step="1" value="1">
    </div>
    <ul class="rh-key" aria-label="Legend" hidden>
      <li><svg viewBox="0 0 24 12" aria-hidden="true"><path class="rh-ny-ordinary" d="M6 6L12 0L18 6L12 12Z"></path></svg>ordinary Nyström</li>
      <li><svg viewBox="0 0 24 12" aria-hidden="true"><path class="rh-ny-curve" d="M0 6H24"></path><circle class="rh-ny-unit" cx="12" cy="6" r="5"></circle></svg>unit equation</li>
      <li><svg viewBox="0 0 24 12" aria-hidden="true"><rect class="rh-ny-matched" x="7" y="1" width="10" height="10"></rect></svg>size-matched equation</li>
      <li><svg viewBox="0 0 24 12" aria-hidden="true"><path class="rh-ny-exact" d="M0 6H24"></path></svg>exact equation</li>
    </ul>
    <div data-plot>
      <picture>
        <source media="(max-width: 560px)" srcset="{{ '/assets/img/corrected-nystrom-equation-mobile.png' | relative_url }}">
        <img src="{{ '/assets/img/corrected-nystrom-equation.png' | relative_url }}" alt="Left: the unit equation for one sketch. Its curve starts at 0.86 times the true eigenvalue and reaches one at 0.98. Right: estimates from 64 sketches. The ordinary values average 0.88, the unit estimates 1.00 and the size-matched estimates 1.00 with the smallest spread." width="2280" height="795" loading="lazy">
      </picture>
    </div>
    <p class="rh-control-note" data-readout aria-live="polite" hidden></p>
  </figure>

  <p><strong>Theory.</strong> For a one-pass Gaussian sketch and a fixed number of leading eigenvalues, the mean squared error of both corrections is at most \(C/m\) times that of ordinary Nyström under conditions on the lower eigenvalues. The leading eigenvalues may coincide, and ordinary Nyström may miss most of an eigenvalue. Under explicit conditions, the same rate holds for any fixed number of block Krylov passes on spectra with polynomial decay or a broad tail.</p>

  <p><strong>Experiments.</strong> We tested the corrections on 267 matrices, most of them kernel matrices from real data. They remove most of the squared error at little additional cost. In one pass, size matching often outperforms ordinary Nyström with four times as many columns.</p>
</section>

<section class="research-highlight" id="negative-shifted-highlight" aria-labelledby="rh-title">
  <header class="rh-header">
    <p class="rh-kicker">Research Highlight · arXiv preprint</p>
    <h2 id="rh-title">Beyond Negative-Ridge Endpoints: Mixed-Sign Spectral Regularization via Negative-Shifted Gradient Descent</h2>
    <p class="rh-takeaway">Finite-time negative-shifted gradient descent crosses a spectral barrier that constrains every stable negative-ridge endpoint, enabling head anti-shrinkage and lower-spectrum control in one path.</p>
    <div class="rh-actions" aria-label="Research links">
      <a class="rh-button" href="https://arxiv.org/pdf/2607.22474" target="_blank" rel="noopener noreferrer">Paper</a>
      <a class="rh-button" href="https://arxiv.org/abs/2607.22474" target="_blank" rel="noopener noreferrer">arXiv</a>
      <a class="rh-button" href="https://github.com/pengzhaostat/mixed-sign-spectral-regularization" target="_blank" rel="noopener noreferrer">Code</a>
    </div>
  </header>

  <div class="rh-background">
    <h3>Why high-dimensional prediction behaves differently</h3>
    <p>When the number of parameters exceeds the sample size, fitting the training data does not by itself determine test performance. Prediction depends on the sample covariance spectrum: a small leading head can carry the recoverable signal, while many weak directions determine how the fitted inverse behaves.</p>
    <p><strong>Notation.</strong> Let \(X\in\mathbb R^{n\times p}\) and \(y=X\beta^\star+\varepsilon\) denote the observed design and response, and let \(\Sigma=\mathbb E(xx^\top)\) be the population feature covariance. In the population eigenbasis, split the observed design as \(X=[X_H\;X_T]\), where \(H\) is the signal-bearing head and \(T\) is the weak tail. We use \(\lambda\) for population covariance eigenvalues—\(\lambda_h\) for the head and \(\lambda_T\) for the flat tail—and \(\mu\) for eigenvalues of the observed Gram matrix.</p>
    <p class="rh-background-equation">\[K=\frac{XX^\top}{n}=K_H+K_T,\qquad K_H=\frac{X_HX_H^\top}{n},\quad K_T=\frac{X_TX_T^\top}{n}\approx aI_n,\quad a=\frac{\operatorname{tr}(\Sigma_T)}{n}.\]</p>
    <p>A high-effective-rank tail can therefore be weak coordinate by coordinate yet create a substantial sample-space floor. The head is learned through \(K_H+aI_n\), so ridgeless regression experiences implicit positive shrinkage on signal-bearing directions. Negative ridge has the corrective sign, but its stable endpoint is limited by a pole and a tail-heavy filter shape.</p>
  </div>

  <div class="rh-common-spike">
    <p><strong>Start with the common-spike model.</strong> If a flat tail has level \(\lambda_T\) and aspect ratio \(\gamma_T=d_T/n\), its many weak directions create the effective floor</p>
    <div class="rh-equation-grid" aria-label="Common-spike mechanism equations">
      <div><span>Implicit floor</span>\[a=\gamma_T\lambda_T.\]</div>
      <div><span>Geometry-suggested shift</span>\[\nu_\star=a+\lambda_h.\]</div>
      <div><span>MP lower-edge heuristic</span>\[\widehat\mu_{\min}^{+}\approx a-2\sqrt{a\lambda_T}.\]</div>
    </div>
    <p>The shift \(\nu_\star\) therefore lies beyond the admissible stable-endpoint range \(0\leq\nu<\widehat\mu_{\min}^{+}\). This is the <strong>Marchenko–Pastur pole barrier</strong>.</p>
  </div>

  <ol class="rh-steps" aria-label="Three-step mechanism">
    <li><span class="rh-step-number">1</span><div><strong>Weak tail directions create an implicit ridge floor.</strong><p>Collectively, the high-effective-rank tail shrinks the signal-bearing head as if a positive ridge of size \(a\) were present.</p></div></li>
    <li><span class="rh-step-number">2</span><div><strong>Stable negative ridge meets a spectral barrier.</strong><p>The endpoint filter \(A_\nu(\mu)=\mu/(\mu-\nu)\) has a pole and amplifies smaller stable eigenvalues most—the wrong shape for head correction with tail control.</p></div></li>
    <li><span class="rh-step-number">3</span><div><strong>Finite time removes the endpoint restriction.</strong><p>Stopping before convergence makes the singularity removable and lets the displacement \(f_{\nu,t}(\mu)-1\) cross sign once, on a data-adaptive leading spectral prefix.</p></div></li>
  </ol>

  <figure class="rh-figure rh-interactive" data-nsgf-demo>
    <figcaption><strong>Figure A. Endpoint versus finite path.</strong> The orange curve is the limiting envelope of all admissible stable negative-ridge endpoints. The blue finite path remains smooth at its selected signed level; increasing \(\nu\) can lift its response on large, signal-rich eigenvalues above the endpoint envelope, while stopping time controls lower-spectrum exposure.</figcaption>
    <div class="rh-controls" aria-label="Interactive filter controls">
      <label for="rh-nu">Finite-path level \(\nu\) <output id="rh-nu-value" for="rh-nu">1.30</output></label>
      <input id="rh-nu" type="range" min="0.50" max="2.00" step="0.05" value="1.30">
      <label for="rh-time">Stopping time \(t\) <output id="rh-time-value" for="rh-time">0.95</output></label>
      <input id="rh-time" type="range" min="0.20" max="1.60" step="0.05" value="0.95">
    </div>
    <p class="rh-control-note">Schematic normalization: orange is the admissible endpoint envelope as \(\nu\uparrow\widehat\mu_{\min}^{+}\); blue uses the selected \((\nu,t)\).</p>
    <svg id="rh-filter-svg" viewBox="0 0 760 430" role="img" aria-labelledby="rh-filter-title rh-filter-desc">
      <title id="rh-filter-title">Admissible stable-endpoint envelope and supercritical finite-time spectral filter</title>
      <desc id="rh-filter-desc">An interactive spectral-filter plot ordered from small eigenvalues on the left to large eigenvalues on the right. The orange curve is the envelope of all admissible stable negative-ridge endpoints and rises toward the stable-endpoint barrier. The blue finite-time path is smooth at its selected signed level and, for supercritical choices, can exceed the orange envelope on large signal-rich eigenvalues.</desc>
      <rect class="rh-region rh-tail-region" id="rh-tail-region" x="64" y="34" width="250" height="292"></rect>
      <rect class="rh-region rh-head-region" id="rh-head-region" x="314" y="34" width="398" height="292"></rect>
      <line class="rh-grid" x1="64" y1="260" x2="712" y2="260"></line>
      <line class="rh-axis" x1="64" y1="326" x2="712" y2="326"></line>
      <polygon class="rh-axis-arrow" points="712,326 701,320 701,332"></polygon>
      <line class="rh-axis" x1="64" y1="34" x2="64" y2="326"></line>
      <line class="rh-ridgeless" x1="64" y1="260" x2="712" y2="260"></line>
      <line class="rh-pole" id="rh-pole" x1="147" y1="34" x2="147" y2="326"></line>
      <line class="rh-finite-pole" id="rh-finite-pole" x1="317" y1="34" x2="317" y2="326"></line>
      <path class="rh-endpoint-path" id="rh-endpoint-path" d=""></path>
      <path class="rh-finite-path" id="rh-finite-path" d=""></path>
      <line class="rh-crossover-line" id="rh-crossover-line" x1="314" y1="34" x2="314" y2="326"></line>
      <circle class="rh-crossover-dot" id="rh-crossover-dot" cx="314" cy="260" r="5"></circle>
      <g class="rh-head-gain" id="rh-head-gain" aria-hidden="true">
        <line class="rh-head-gain-line" id="rh-head-gain-line" x1="629" y1="209" x2="629" y2="188"></line>
        <circle class="rh-gain-endpoint-dot" id="rh-gain-endpoint-dot" cx="629" cy="209" r="4"></circle>
        <circle class="rh-gain-finite-dot" id="rh-gain-finite-dot" cx="629" cy="188" r="4"></circle>
        <text class="rh-label rh-blue-text" id="rh-head-gain-label" x="479" y="178">supercritical head gain</text>
      </g>
      <text class="rh-label" x="70" y="52">tail control</text>
      <text class="rh-label" x="560" y="52">head anti-shrinkage</text>
      <text class="rh-label" x="615" y="251">ridgeless f = 1</text>
      <text class="rh-label" id="rh-pole-label" x="155" y="72">endpoint barrier μ̂⁺min</text>
      <text class="rh-label rh-blue-text" id="rh-finite-pole-label" x="325" y="91">removable μ = ν</text>
      <text class="rh-label" id="rh-crossover-label" x="320" y="281">crossover</text>
      <text class="rh-axis-label" x="68" y="354">small eigenvalues</text>
      <text class="rh-axis-label" x="584" y="354">large eigenvalues</text>
      <text class="rh-axis-label" x="344" y="376">empirical eigenvalue μ →</text>
      <text class="rh-axis-label" x="18" y="28">filter</text>
      <g class="rh-legend" aria-hidden="true">
        <line class="rh-endpoint-path" x1="82" y1="405" x2="112" y2="405"></line><text x="118" y="410">admissible endpoint envelope</text>
        <line class="rh-finite-path" x1="350" y1="405" x2="380" y2="405"></line><text x="386" y="410">selected finite path</text>
      </g>
    </svg>
    <p class="rh-formula">\[f_{\nu,t}(\mu)=\frac{\mu}{\mu-\nu}\left\{1-e^{-t(\mu-\nu)}\right\},\qquad f_{\nu,t}(\nu)=\nu t.\]</p>
  </figure>

  <figure class="rh-figure">
    <figcaption><strong>Figure B. The Marchenko–Pastur barrier.</strong> The population correction lies beyond the stable endpoint interval, while a finite-time path can operate there without taking an unstable inverse.</figcaption>
    <svg viewBox="0 0 760 300" role="img" aria-labelledby="rh-mp-title rh-mp-desc">
      <title id="rh-mp-title">Marchenko–Pastur endpoint barrier</title>
      <desc id="rh-mp-desc">A horizontal spectral scale marks the stable endpoint interval below the smallest positive empirical eigenvalue, the Marchenko–Pastur bulk, the tail floor a, and nu star equal to a plus lambda h beyond the stable interval. A blue arrow indicates that finite-time dynamics can use nu star.</desc>
      <line class="rh-axis" x1="70" y1="172" x2="704" y2="172"></line>
      <rect class="rh-mp-bulk" x="282" y="133" width="236" height="78" rx="8"></rect>
      <line class="rh-stable-interval" x1="80" y1="172" x2="268" y2="172"></line>
      <line class="rh-marker rh-edge-marker" x1="282" y1="112" x2="282" y2="220"></line>
      <line class="rh-marker rh-floor-marker" x1="445" y1="112" x2="445" y2="220"></line>
      <line class="rh-marker rh-star-marker" x1="640" y1="92" x2="640" y2="220"></line>
      <path class="rh-operation-arrow" d="M 520 78 C 565 42, 616 45, 637 82"></path>
      <polygon class="rh-arrow-head" points="637,82 626,73 626,88"></polygon>
      <text class="rh-label" x="92" y="150">admissible stable endpoints</text>
      <text class="rh-label" x="304" y="156">empirical MP bulk</text>
      <text class="rh-label" x="237" y="241">μ̂⁺min ≈ a − 2√(aλT)</text>
      <text class="rh-label" x="430" y="241">a</text>
      <text class="rh-label" x="590" y="241">ν★ = a + λh</text>
      <text class="rh-label rh-blue-text" x="508" y="39">finite-time path</text>
      <text class="rh-label" x="520" y="59">no endpoint convergence required</text>
    </svg>
  </figure>

</section>

## Networks and relational data

Many modern datasets describe relationships rather than independent observations. My work develops latent-space, covariate-assisted, dynamic, and spatial models for networks, with an emphasis on uncertainty quantification, robustness, and interpretable structure. Examples include structured variational inference for dynamic latent space models ([JMLR, 2024](https://jmlr.org/papers/v25/22-0514.html)), an approximate Bayesian approach to covariate-dependent graphical modeling ([Bernoulli, accepted](https://arxiv.org/abs/2303.08979)), and robust high-dimensional covariate-assisted network modeling ([arXiv preprint](https://arxiv.org/abs/2505.02986)).

## Fine-tuning and evaluating machine-learning models

I also work on statistical questions in fine-tuning and evaluating machine-learning models. One paper shows that the starting subspace of a LoRA adapter matters most when labeled data are scarce relative to the representation dimension, and uses a spiked-covariance analysis to describe when that subspace can be estimated stably ([NeurIPS 2026](https://arxiv.org/abs/2611.23428)). Another audits the recall of named entity recognition systems by sampling representative sentences ([AAAI 2027](https://arxiv.org/abs/2612.25443), [code](https://github.com/Nischal1011/capture-recapture-ner)).

<script src="{{ '/assets/js/corrected-nystrom-highlight.js' | relative_url }}" defer></script>
<script src="{{ '/assets/js/research-highlight.js' | relative_url }}" defer></script>
