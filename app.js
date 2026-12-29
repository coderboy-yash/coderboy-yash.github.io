{
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const links = (p) => {
    const a = [];
    if (p.code) a.push(`<a target="_blank" rel="noopener" href="${esc(p.code)}" aria-label="Code for ${esc(p.name)}">GitHub</a>`);
    return a.length ? `<div class="links">${a.join("")}</div>` : "";
  };
  const body = (p) => `<h3>${esc(p.name)}</h3><p>${esc(p.text)}</p><p class="meta">${p.year}. ${p.tech.map(esc).join(", ")}</p>${links(p)}`;

  const show = (g) => {
    const on = DATA.projects.filter((p) => g === "all" || p.group === g);
    const big = on.filter((p) => p.group !== "learning"), small = on.filter((p) => p.group === "learning");
    $("grid").innerHTML = big.map((p) => `<div>${p.img ? `<img src="img/${esc(p.img)}.webp" width="1000" height="563" loading="lazy" alt="Screenshot of ${esc(p.name)}">` : ""}${body(p)}</div>`).join("");
    $("grid").hidden = !big.length;
    $("list").innerHTML = small.map((p) => `<li>${body(p)}</li>`).join("");
    $("early").hidden = !small.length;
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
    $("line").innerHTML = `<path class="area" d="M${xy[0][0]},${h - 34} L${path} L${xy[n - 1][0]},${h - 34} Z"/><line class="axis" x1="0" x2="${w}" y1="${h - 34}" y2="${h - 34}"/><path class="stroke" d="M${path}"/>` +
      xy.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="7"/><text class="num" x="${x + 8}" y="${y - 18}">${esc(pts[i].title)}</text><text x="${x}" y="${h - 10}">${pts[i].year}</text>`).join("");
  };
  const lineRO = new ResizeObserver(drawLine);
  lineRO.observe($("line"));

  $("profiles").innerHTML = DATA.profiles.map((p) => `<li><h3>${esc(p.site)}</h3><p class="stat">${esc(p.stat)}</p><p>${esc(p.text)}</p><div class="links"><a target="_blank" rel="noopener" href="${esc(p.url)}">View ${esc(p.site)} profile</a></div></li>`).join("");
  const top = Math.max(...DATA.contests.map((c) => c[1]));
  $("chart").innerHTML = DATA.contests.map(([d, r, n, k]) => `<div class="row" title="${esc(n)}, rank ${k}"><span>${esc(d)}</span><i style="width:${(r / top) * 100}%">${r}</i></div>`).join("");

  if (DATA.certificates.length) {
    $("certificates").hidden = $("certnav").hidden = false;
    $("certs").innerHTML = DATA.certificates.map((c) => `<li>${/\.(webp|png|jpe?g)$/i.test(c.file || "") ? `<img src="${esc(c.file)}" loading="lazy" alt="Certificate: ${esc(c.name)}">` : ""}<h3>${esc(c.name)}</h3><p class="meta">${esc(c.by)}, ${esc(c.year)}</p>${c.file ? `<div class="links"><a target="_blank" rel="noopener" href="${esc(c.file)}">View certificate</a></div>` : ""}</li>`).join("");
  }
}
