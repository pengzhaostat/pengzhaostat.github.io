---
layout: about
title: About
permalink: /

profile:
  align: right
  image: peng_zhao.jpg
  image_circular: false
  more_info: >
    <p>pzhao [at] udel [dot] edu</p>
    <p>214 Townsend Hall, Newark, DE 19716</p>

selected_papers: true
social: false

announcements:
  enabled: true
  scrollable: false
  limit: 4

latest_posts:
  enabled: false
  scrollable: false
  limit: 3
---

<link rel="stylesheet" href="{{ '/assets/css/home-highlight.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/publication-links.css' | relative_url }}">

I am an Assistant Professor in the [Department of Applied Economics and Statistics](https://www.udel.edu/academics/colleges/canr/departments/applied-economics-and-statistics/) at the University of Delaware and a resident faculty member of the [Data Science Institute](https://dsi.udel.edu/).

My research is in high-dimensional statistics, with a focus on **deattenuation and anti-shrinkage**: I study when statistical procedures systematically attenuate recoverable signal, and when undoing, or even reversing, that attenuation improves prediction or estimation. A recent direction is randomized numerical linear algebra, where Nyström approximations from small random sketches attenuate the leading eigenvalues of large matrices. I also work on statistical models for network data and on fine-tuning and evaluating machine-learning models (see [Research](/research/)).

<aside class="home-research-callout" aria-label="Research highlight">
  <p>One current project corrects eigenvalue estimates from randomized Nyström sketches. These sketches systematically underestimate the leading eigenvalues, and averaging more of them does not remove the bias. A new <a href="{{ '/research/#corrected-nystrom-highlight' | relative_url }}">research highlight</a> explains how <strong>corrected Nyström</strong> estimates the missing part of each eigenvalue from the same sketch, without another product with the matrix.</p>
</aside>

Before joining Delaware, I was a postdoctoral researcher in Statistics at Texas A&M University, where I worked with Bani K. Mallick, Anirban Bhattacharya, and Debdeep Pati. I received my Ph.D. in Statistics from Florida State University, advised by Yiyuan She and Yun Yang.

My research is currently supported in part by Microsoft Research through the **Graph Machine Learning** project, where I serve as a co-PI.

For a complete record, please see my [publications](/publications/) or download my [CV](https://pengzhaostat.github.io/assets/pdf/Peng_Zhao_CV.pdf).
