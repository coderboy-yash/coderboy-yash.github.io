{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const chips = (t) => `<ul class="chips">${t.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const button = (p) => (p.code ? `<a target="_blank" rel="noopener" class="go" href="${esc(p.code)}" aria-label="${esc(p.name)} on GitHub">View on GitHub</a>` : "");
  const head = (p) => `<div class="top"><h3>${esc(p.name)}</h3><span class="when-tag">${p.year}</span></div><p>${esc(p.text)}</p>`;
  const photo = (p) => (p.img ? `<div class="pic"><img src="img/${esc(p.img)}.webp" width="${p.size[0]}" height="${p.size[1]}" loading="lazy" alt="Screenshot of ${esc(p.name)}"></div>` : "");
  const card = (p) => (p.wide
    ? `<div class="card wide-card"><div class="info"><div class="lead-in"><div>${head(p)}${chips(p.tech)}${button(p)}</div><ul class="points">${p.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
       <h4>${esc(p.shotsTitle)}</h4><div class="shots">${p.shots.map((s) => `<figure><div class="pic"><img src="img/${esc(s.img)}.webp" width="${s.size[0]}" height="${s.size[1]}" loading="lazy" alt="Screenshot of ${esc(s.name)}"></div><figcaption><b>${esc(s.name)}</b>${esc(s.text)}</figcaption></figure>`).join("")}</div></div></div>`
    : `<div class="card">${photo(p)}<div class="info">${p.img ? `<span class="tag">${esc(DATA.groups[p.group])}</span>` : ""}${head(p)}${chips(p.tech)}${button(p)}</div></div>`);

  // Project cards slide in from the left and right, once, as they scroll into view.
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.remove("from-left", "from-right"); seen.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  const slideIn = () => {
    seen.disconnect();
    if (still) return;
    for (const box of [$("grid"), $("list")]) [...box.children].forEach((el, i) => {
      const oneColumn = el.offsetWidth > box.offsetWidth * 0.8;
      const right = oneColumn ? i % 2 : el.offsetLeft - box.offsetLeft > box.offsetWidth / 3;
      el.classList.add(right ? "from-right" : "from-left");
      seen.observe(el);
    });
  };

  const show = (g) => {
    const on = DATA.projects.filter((p) => g === "all" || p.group === g);
    const big = on.filter((p) => p.group !== "learning"), small = on.filter((p) => p.group === "learning");
    $("grid").innerHTML = big.map(card).join("");
    $("grid").hidden = !big.length;
    $("list").innerHTML = small.map((p) => `<li>${card(p)}</li>`).join("");
    $("early").hidden = !small.length;
    slideIn();
    for (const b of $("filters").children) b.setAttribute("aria-pressed", b.dataset.g === g);
  };
  $("filters").innerHTML = Object.entries({ all: "All", ...DATA.groups }).map(([k, v]) => `<button type="button" data-g="${k}">${esc(v)}</button>`).join("");
  $("filters").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.g); });
  show("all");

  let sum = 0;
  const pts = DATA.journey.map((y) => ({ ...y, total: (sum += y.added.length) }));
  $("line").setAttribute("aria-label", "Rising line showing my path: " + pts.map((p) => `${p.year}, ${p.title}`).join("; "));
  $("steps").innerHTML = pts.map((y) => `<li><p class="yr">${y.year}</p><h3>${esc(y.title)}</h3><p>${esc(y.text)}</p><p class="new">New: ${y.added.map(esc).join(", ")}</p></li>`).join("");
  const drawLine = () => {
    const w = $("line").clientWidth, h = $("line").clientHeight, n = pts.length;
    const xy = pts.map((p, i) => [((i + 0.5) * w) / n, h - 34 - (p.total / sum) * (h - 90)]);
    const path = xy.map((p) => p.join(",")).join(" L");
    $("line").innerHTML = `<path class="area" d="M${xy[0][0]},${h - 34} L${path} L${xy[n - 1][0]},${h - 34} Z"/><line class="axis" x1="0" x2="${w}" y1="${h - 34}" y2="${h - 34}"/><path class="stroke" pathLength="1" d="M${path}"/>` +
      xy.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7"/><text class="num" x="${x + 8}" y="${y - 18}">${esc(pts[i].title)}</text><text x="${x}" y="${h - 10}">${pts[i].year}</text>`).join("");
  };
  const lineRO = new ResizeObserver(drawLine);
  lineRO.observe($("line"));
  // The graph rises from the bottom every time it scrolls into view.
  if (!still) {
    $("line").classList.add("grow");
    const lineSeen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) $("line").classList.remove("grow");
      else $("line").classList.add("grow");
    });
    lineSeen.observe($("line").parentElement);
  }

  $("profiles").innerHTML = DATA.profiles.map((p) => `<li><h3>${esc(p.site)}</h3><p class="stat">${esc(p.stat)}</p><p>${esc(p.text)}</p><div class="links"><a target="_blank" rel="noopener" href="${esc(p.url)}">View ${esc(p.site)} profile</a></div></li>`).join("");
  const top = Math.max(...DATA.contests.map((c) => c[1]));
  $("chart").innerHTML = DATA.contests.map(([d, r, n, k]) => `<div class="row" title="${esc(n)}, rank ${k}"><span>${esc(d)}</span><i style="width:${(r / top) * 100}%">${r}</i></div>`).join("");

  if (DATA.certificates.length) {
    $("certificates").hidden = $("certnav").hidden = false;
    $("certs").innerHTML = DATA.certificates.map((c) => `<li>${/\.(webp|png|jpe?g)$/i.test(c.file || "") ? `<img src="${esc(c.file)}" loading="lazy" alt="Certificate: ${esc(c.name)}">` : ""}<h3>${esc(c.name)}</h3><p class="meta">${esc(c.by)}, ${esc(c.year)}</p>${c.file ? `<div class="links"><a target="_blank" rel="noopener" href="${esc(c.file)}">View certificate</a></div>` : ""}</li>`).join("");
  }
}
