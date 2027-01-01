// Interactive figure of the corrected Nyström highlight on the research page.
// The data file has the estimates of 20 eigenvalues from 64 stored sketches of one kernel matrix, divided by the true eigenvalues.
// Without JavaScript, or if the data cannot be loaded, the figure keeps its static image.
(() => {
  const root = document.querySelector("[data-nystrom-demo]");
  if (!root) return;

  const plot = root.querySelector("[data-plot]");
  const readout = root.querySelector("[data-readout]");
  const sketchInput = root.querySelector("#rh-sketch");
  const indexInput = root.querySelector("#rh-index");

  const methods = ["ordinary", "unit", "matched"];
  const domain = { left: 0.3, right: 1.5, top: 1.7 };
  const ticks = [0.4, 0.6, 0.8, 1, 1.2, 1.4];

  const marks = {
    ordinary: (x, y, r) => `<path d="M${x - r} ${y}L${x} ${y - r}L${x + r} ${y}L${x} ${y + r}Z"/>`,
    unit: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${0.9 * r}"/>`,
    matched: (x, y, r) => `<rect x="${x - 0.8 * r}" y="${y - 0.8 * r}" width="${1.6 * r}" height="${1.6 * r}"/>`,
  };
  const line = (name, x1, y1, x2, y2) => `<line class="${name}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  const text = (content, x, y, anchor = "middle") => `<text class="rh-label" x="${x}" y="${y}" text-anchor="${anchor}">${content}</text>`;
  const percent = (value) => `${(100 * Math.abs(value)).toFixed(1)} percent`;
  const error = (value) => `${percent(value)} ${value < 0 ? "below" : "above"}`;

  // The left side of the unit equation is t (t - ell) S1. It equals one at the unit estimate, so S1 = 1 / (unit (unit - ell)).
  // The exact equation has the same form and equals one at the true eigenvalue.
  const curve = (ordinary, solution, x, y) => {
    const points = [];
    for (let step = 0; step <= 60; step += 1) {
      const t = ordinary + ((domain.right - ordinary) * step) / 60;
      const value = (t * (t - ordinary)) / (solution * (solution - ordinary));
      if (value > domain.top) {
        const end = (ordinary + Math.sqrt(ordinary ** 2 + 4 * domain.top * solution * (solution - ordinary))) / 2;
        points.push(`${x(end).toFixed(1)} ${y(domain.top).toFixed(1)}`);
        break;
      }
      points.push(`${x(t).toFixed(1)} ${y(value).toFixed(1)}`);
    }
    return `M${points.join("L")}`;
  };

  const draw = (ratios) => {
    const sketch = Number(sketchInput.value) - 1;
    const index = Number(indexInput.value) - 1;
    const [ordinary, unit, matched] = methods.map((method) => ratios[method][index][sketch]);

    const width = Math.max(300, Math.min(760, plot.clientWidth));
    const frame = { left: 40, right: width - 12, top: 30, bottom: 214 };
    const strip = { first: 292, step: 38 };
    const bottom = strip.first + 2.75 * strip.step;
    const x = (value) => frame.left + ((value - domain.left) / (domain.right - domain.left)) * (frame.right - frame.left);
    const y = (value) => frame.bottom - (value / domain.top) * (frame.bottom - frame.top);

    const parts = [text(`(a) unit equation for sketch ${sketch + 1}`, frame.left, 15, "start")];
    parts.push(line("rh-ny-rule", frame.left, y(1), frame.right, y(1)), line("rh-ny-rule", x(1), frame.top, x(1), frame.bottom));
    parts.push(`<path class="rh-ny-exact" d="${curve(ordinary, 1, x, y)}"/>`, `<path class="rh-ny-curve" d="${curve(ordinary, unit, x, y)}"/>`);
    parts.push(
      line("rh-axis", frame.left, frame.top, frame.left, frame.bottom),
      line("rh-axis", frame.left, frame.bottom, frame.right, frame.bottom)
    );
    [0, 0.5, 1, 1.5].forEach((value) =>
      parts.push(line("rh-axis", frame.left - 4, y(value), frame.left, y(value)), text(value, frame.left - 8, y(value) + 4.5, "end"))
    );
    parts.push(line("rh-ny-deficit", x(ordinary), y(0), x(1), y(0)), line("rh-ny-remaining", x(unit), y(1), x(1), y(1)));
    parts.push(`<circle class="rh-ny-open" cx="${x(1)}" cy="${y(1)}" r="5"/>`);
    parts.push(
      `<g class="rh-ny-ordinary">${marks.ordinary(x(ordinary), y(0), 6.5)}</g>`,
      `<g class="rh-ny-unit">${marks.unit(x(unit), y(1), 6.5)}</g>`
    );

    parts.push(text(`(b) eigenvalue ${index + 1} from all 64 sketches`, frame.left, strip.first - 30, "start"));
    parts.push(line("rh-ny-rule", x(1), strip.first - 20, x(1), bottom), line("rh-axis", frame.left, bottom, frame.right, bottom));
    methods.forEach((method, row) => {
      const values = ratios[method][index];
      const center = strip.first + row * strip.step;
      const mean = x(values.reduce((sum, value) => sum + value, 0) / values.length);
      const dots = values.map((value, k) => marks[method](x(value), center + 20 * (((k + 1) * 0.618034) % 1) - 10, 3.4)).join("");
      parts.push(`<g class="rh-ny-${method} rh-ny-dots">${dots}</g>`, line("rh-ny-mean", mean, center - 14, mean, center + 14));
      parts.push(`<g class="rh-ny-${method} rh-ny-current">${marks[method](x(values[sketch]), center, 6.5)}</g>`);
    });
    ticks.forEach((value) => {
      parts.push(line("rh-axis", x(value), frame.bottom, x(value), frame.bottom + 4), text(value, x(value), frame.bottom + 18));
      parts.push(line("rh-axis", x(value), bottom, x(value), bottom + 4), text(value, x(value), bottom + 18));
    });
    parts.push(text("value divided by the true eigenvalue", (frame.left + frame.right) / 2, bottom + 38));

    const label = `Unit equation for sketch ${sketch + 1} and eigenvalue ${index + 1}, and the estimates of this eigenvalue from all 64 sketches.`;
    plot.innerHTML = `<svg viewBox="0 0 ${width} ${bottom + 50}" role="img" aria-label="${label}">${parts.join("")}</svg>`;
    root.querySelector("#rh-sketch-value").textContent = sketch + 1;
    root.querySelector("#rh-index-value").textContent = index + 1;
    const factor = (unit * (unit - ordinary)) / (1 - ordinary);
    readout.textContent =
      `Sketch ${sketch + 1}, eigenvalue ${index + 1}. Ordinary Nyström misses ${percent(1 - ordinary)} of the eigenvalue. ` +
      `The quadratic form is ${factor.toFixed(2)} times its estimated trace. ` +
      `The unit estimate is ${error(unit - 1)} the true value, and the size-matched estimate is ${error(matched - 1)} it.`;
  };

  fetch(root.dataset.source)
    .then((response) => {
      if (!response.ok) throw new Error(response.statusText);
      return response.json();
    })
    .then((ratios) => {
      root.querySelectorAll("[hidden]").forEach((element) => {
        element.hidden = false;
      });
      const update = () => draw(ratios);
      sketchInput.addEventListener("input", update);
      indexInput.addEventListener("input", update);
      window.addEventListener("resize", update);
      update();
    })
    .catch(() => {});
})();
