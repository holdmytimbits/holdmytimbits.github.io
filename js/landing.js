(function () {
  const T = window.TERMS;
  // one colour per phrase, like the figures in a chain; "on" is the text colour that reads on it
  const COLOURS = {
    "robotics": ["var(--cobalt)", "#fff"],
    "longer-lives": ["var(--tomato)", "#fff"],
    "strengthening": ["var(--mustard)", "#2B2B29", "#A87508"],
    "relationships": ["var(--teal)", "#fff"],
    "simple": ["var(--green)", "#fff"],
    "affordable": ["var(--pink)", "#2B2B29", "#C0406F"],
    "every-stage": ["var(--orange)", "#2B2B29", "#B9520E"]
  };
  document.querySelectorAll("[data-term]").forEach(el => {
    const c = COLOURS[el.dataset.term]; if (!c) return;
    el.style.setProperty("--c", c[0]); el.style.setProperty("--on", c[1]);
  });
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

  /* ---------- Team Timbits: figures, cards, and the thread through their hands ---------- */
  const TEAM = window.TEAM || [];
  const onTeam = !!$("#figures"), onPrompt = !!$("#board");
  if (onTeam) {
  $("#figures").innerHTML = TEAM.map((p, i) => window.drawFigure(p, i, TEAM.length)).join("");
  $("#cards").innerHTML = TEAM.map(p => `<li class="card" style="--c:${p.colour}">
      <h2>${esc(p.name)}</h2>
      <p class="role">${esc(p.role)}</p>
      <p class="bio">${esc(p.bio)}</p>
      <p class="uni">${esc(p.uni)}</p>
      <p class="city">${esc(p.now)}</p>
      <a href="${p.link}" target="_blank" rel="noopener noreferrer">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a>
    </li>`).join("");

  function drawThread() {
    const chain = $("#chain"), th = $("#thread"), c = chain.getBoundingClientRect();
    const pts = $$("#figures .hand").filter(h => !h.classList.contains("wave")).map(h => {
      const r = h.getBoundingClientRect(); return [r.left + r.width / 2 - c.left, r.top + r.height / 2 - c.top];
    }).sort((a, b) => a[0] - b[0]);
    if (!pts.length) return;
    const far = Math.max(window.innerWidth, 1400);
    const all = [[pts[0][0] - far, pts[0][1] + 60], [pts[0][0] - 120, pts[0][1] - 30], ...pts, [pts[pts.length - 1][0] + 120, pts[pts.length - 1][1] + 40], [pts[pts.length - 1][0] + far, pts[pts.length - 1][1] - 50]];
    let d = `M${all[0][0]} ${all[0][1]}`;
    for (let k = 1; k < all.length; k++) {
      const [x0, y0] = all[k - 1], [x1, y1] = all[k], mx = (x0 + x1) / 2, dip = (k % 2 ? 26 : -18);
      d += ` Q${mx} ${(y0 + y1) / 2 + dip} ${x1} ${y1}`;
    }
    th.innerHTML = `<path d="${d}"/>`;
    // the lantern hangs from the hands joined in the middle
    const mid = Math.floor(pts.length / 2), a = pts[mid - 1], b = pts[mid], L = $("#passed-lantern");
    if (a && b) { L.style.left = ((a[0] + b[0]) / 2) + "px"; L.style.top = ((a[1] + b[1]) / 2 - 6) + "px"; }
  }

  }

  /* ---------- Build one section per term ---------- */
  if (onPrompt) {
  $("#terms").innerHTML = T.map((t, i) => {
    const next = T[i + 1];
    const c = COLOURS[t.id] || ["var(--red)", "#fff"];
    return `<section class="term-section" id="t-${t.id}" aria-labelledby="h-${t.id}" style="--c:${c[0]};--on:${c[1]}${c[2] ? `;--ct:${c[2]}` : ""}">
      <div class="term-inner">
        <div>
          <p class="term-label">From the prompt</p>
          <h2 class="term-phrase" id="h-${t.id}">${esc(t.phrase.replace(/,$/, ""))}</h2>
          <span class="term-keyword">${esc(t.keyword)}</span>
          <p class="stanford-quote">“${esc(t.stanford)}”</p>
        </div>
        <div class="term-body">
          <h3>What it means</h3>
          <p>${esc(t.general)}</p>
          <button class="reveal" type="button" aria-expanded="false" aria-controls="more-${t.id}">Show where this led us</button>
          <div class="more" id="more-${t.id}" hidden>
            <h3>Our reading</h3>
            <p>${esc(t.reading)}</p>
            <h3>Target area</h3>
            <p>${esc(t.target)}</p>
          </div>
          <nav class="term-nav" aria-label="Move between phrases">
            <a href="#prompt">Back to the prompt</a>
            ${next ? `<a href="#t-${next.id}">Next: ${esc(next.phrase.replace(/,$/, ""))}</a>` : `<a href="#target">Next: how we landed on our target area</a>`}
          </nav>
        </div>
      </div>
    </section>`;
  }).join("");

  $$(".reveal").forEach(b => b.addEventListener("click", () => {
    const open = b.getAttribute("aria-expanded") === "true";
    b.setAttribute("aria-expanded", String(!open));
    b.textContent = open ? "Show where this led us" : "Hide where this led us";
    document.getElementById(b.getAttribute("aria-controls")).hidden = open;
  }));

  /* ---------- What we walked in with: heads that open, ideas that pop out ---------- */
  if ($("#minds") && TEAM.length) {
    $("#minds").innerHTML = TEAM.map((p, i) => {
      const first = p.name.split(" ")[0];
      return `<li class="mind" style="--c:${p.colour};--on:${p.on || "#fff"}">
        <button class="face" type="button" aria-expanded="false" aria-describedby="mind-${p.id}">${window.drawFigure(p, i, TEAM.length, { head: true })}<span class="face-name">${esc(first)}</span></button>
        <ul class="ideas" id="mind-${p.id}" aria-label="What ${esc(first)} walked in with">${p.minds.map(m => `<li>${esc(m)}</li>`).join("")}</ul>
      </li>`;
    }).join("");
    $$(".mind .face").forEach(btn => btn.addEventListener("click", () => {
      const li = btn.parentElement, open = !li.classList.contains("open");
      $$(".mind.open").forEach(o => { o.classList.remove("open"); o.querySelector(".face").setAttribute("aria-expanded", "false"); });
      if (open) { li.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
    }));
  }

  /* ---------- Four threads, one from each head, spiral down into the prompt ---------- */
  function drawSpiral() {
    const sv = $("#spiral-down"); if (!sv) return;
    const box = sv.getBoundingClientRect(), W = box.width, H = box.height;
    const C = [W / 2, H * 0.52], turns = 1.35;
    const R0 = Math.min(W * 0.36, 210);
    const heads = $$(".mind .bust").map(b => { const r = b.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.bottom - box.top + 34]; });
    let out = "";
    heads.forEach((S, i) => {
      const th0 = Math.atan2(S[1] - C[1], S[0] - C[0]);
      const P0 = [C[0] + R0 * Math.cos(th0), C[1] + R0 * Math.sin(th0)];
      const k1 = Math.max(40, (P0[1] - S[1]) * 0.6), k2 = R0 * 0.55, T = [-Math.sin(th0), Math.cos(th0)];
      let d = `M${S[0].toFixed(1)} ${S[1].toFixed(1)} C${S[0].toFixed(1)} ${(S[1] + k1).toFixed(1)} ${(P0[0] - T[0] * k2).toFixed(1)} ${(P0[1] - T[1] * k2).toFixed(1)} ${P0[0].toFixed(1)} ${P0[1].toFixed(1)}`;
      const steps = 90;
      for (let k = 1; k <= steps; k++) {
        const t = k / steps, th = th0 + t * turns * 2 * Math.PI, r = R0 * (1 - t) + 6 * t;
        d += ` L${(C[0] + r * Math.cos(th)).toFixed(1)} ${(C[1] + r * Math.sin(th)).toFixed(1)}`;
      }
      out += `<path d="${d}" style="stroke:${TEAM[i].colour}"/>`;
    });
    out += `<path d="M${C[0]} ${C[1]} L${C[0]} ${H + 10}" style="stroke:var(--ink)"/>`;
    sv.innerHTML = out;
    if (!sv.dataset.drawn) {
      const paths = [...sv.querySelectorAll("path")];
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce && "IntersectionObserver" in window) {
        paths.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
        const io = new IntersectionObserver(es => es.forEach(e => {
          if (!e.isIntersecting) return;
          paths.forEach((p, k) => { p.style.transition = `stroke-dashoffset ${k === paths.length - 1 ? .6 : 1.8}s ease-in-out ${k === paths.length - 1 ? 1.8 : k * .12}s`; p.style.strokeDashoffset = 0; });
          sv.dataset.drawn = "1"; io.disconnect();
        }), { threshold: .35 });
        io.observe(sv);
      } else sv.dataset.drawn = "1";
    }
  }

  /* ---------- Wires from each phrase to its box ---------- */
  const board = $("#board"), svg = $("#wires");
  const NS = "http://www.w3.org/2000/svg";

  function draw() {
    svg.innerHTML = "";
    if (getComputedStyle(svg).display === "none") return;
    const b = board.getBoundingClientRect();
    const rel = r => ({ l: r.left - b.left, t: r.top - b.top, r: r.right - b.left, bt: r.bottom - b.top, cx: (r.left + r.right) / 2 - b.left, cy: (r.top + r.bottom) / 2 - b.top });

    // sticker to the prompt
    const st = rel($("#sticker").getBoundingClientRect()), pr = rel($("#prompt p").getBoundingClientRect());
    addPath(`M${st.r + 4} ${st.cy} C${st.r + 60} ${st.cy}, ${pr.cx - 40} ${pr.t - 40}, ${pr.cx - 10} ${pr.t - 6}`, "sticker");

    $$(".box").forEach(box => {
      const id = box.dataset.term;
      const term = $(`.term[data-term="${id}"]`);
      if (!term) return;
      const rects = [...term.getClientRects()].map(rel);
      const bx = rel(box.getBoundingClientRect());
      // pick the line fragment of the phrase closest to the box
      const tr = rects.sort((a, c) => Math.hypot(a.cx - bx.cx, a.cy - bx.cy) - Math.hypot(c.cx - bx.cx, c.cy - bx.cy))[0];
      let sx, sy, ex, ey, c1, c2;
      if (bx.bt < tr.t - 30) {             // box above the phrase
        sx = tr.cx; sy = tr.t - 2; ex = bx.cx; ey = bx.bt + 4;
        c1 = [sx, sy - 50]; c2 = [ex, ey + 50];
      } else if (bx.t > tr.bt + 80) {      // box well below
        sx = tr.cx; sy = tr.bt + 4; ex = bx.cx; ey = bx.t - 4;
        c1 = [sx, sy + 60]; c2 = [ex, ey - 60];
      } else if (bx.r < tr.l) {            // box to the left
        sx = tr.l - 4; sy = tr.cy; ex = bx.r + 4; ey = bx.cy;
        c1 = [sx - 40, sy]; c2 = [ex + 40, ey];
      } else {                             // box to the right
        sx = tr.r + 4; sy = tr.cy; ex = bx.l - 4; ey = bx.cy;
        c1 = [sx + 40, sy]; c2 = [ex - 40, ey];
      }
      addPath(`M${sx} ${sy} C${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${ex} ${ey}`, id);
    });
  }
  function addPath(d, id) {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d); p.setAttribute("class", "wire"); p.dataset.term = id;
    if (id === "sticker") p.classList.add("thin");
    else if (COLOURS[id]) p.style.setProperty("--c", COLOURS[id][0]);
    svg.appendChild(p);
  }

  /* ---------- Hovering a phrase lights its box and wire, and the reverse ---------- */
  function light(id, on) {
    $$(`[data-term="${id}"]`).forEach(el => el.classList.toggle("on", on));
    svg.classList.toggle("dim", on);
  }
  $$(".term, .box").forEach(el => {
    const id = el.dataset.term;
    ["mouseenter", "focus"].forEach(ev => el.addEventListener(ev, () => light(id, true)));
    ["mouseleave", "blur"].forEach(ev => el.addEventListener(ev, () => light(id, false)));
  });

  /* ---------- Spiral of care around the lantern ---------- */
  (function spiral() {
    const sp = $("#spiral"); if (!sp) return;
    const pal = ["--tomato", "--mustard", "--teal", "--cobalt", "--pink", "--green", "--orange"];
    const turns = 3.1, a0 = 52, gap = 30, segs = 30;
    const pt = th => { const r = a0 + gap * th / (2 * Math.PI); return [r * Math.cos(th), r * Math.sin(th)]; };
    const total = turns * 2 * Math.PI, step = total / segs;
    let out = "";
    for (let i = 0; i < segs; i++) {
      const s0 = i * step + step * .12, s1 = (i + 1) * step - step * .12;
      let d = "";
      for (let k = 0; k <= 8; k++) { const [x, y] = pt(s0 + (s1 - s0) * k / 8); d += (k ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1); }
      out += `<path class="seg" d="${d}" style="stroke:var(${pal[i % pal.length]});--d:${(i * .045).toFixed(2)}s"/>`;
    }
    // the lantern at the centre: faceless, with a soft glow
    out += `<circle class="lantern-glow" r="38" fill="var(--mustard)" opacity=".28"/>
      <rect x="-15" y="-26" width="30" height="50" rx="12" fill="#2B2B29"/>
      <rect x="-9" y="-16" width="18" height="26" rx="7" fill="var(--mustard)"/>
      <path d="M-8 -26 Q0 -40 8 -26" fill="none" stroke="#2B2B29" stroke-width="4" stroke-linecap="round"/>`;
    sp.innerHTML = out;
    sp.querySelectorAll(".seg").forEach(p => p.style.setProperty("--len", Math.ceil(p.getTotalLength())));
  })();

  }

  const redraw = () => { if (onPrompt) { draw(); drawSpiral(); } if (onTeam) drawThread(); };
  redraw();
  window.addEventListener("resize", redraw);
  if (document.fonts) document.fonts.ready.then(redraw);
})();
