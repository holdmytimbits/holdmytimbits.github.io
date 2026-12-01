/* Prompt page: heads, the prompt read twice, and one thread that runs from our heads to the how-might-we. */
(function () {
  const T = window.TERMS, TEAM = window.TEAM || [];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const byId = Object.fromEntries(T.map(t => [t.id, t]));

  // one colour per phrase; [colour, text colour on it, darker text colour for headings]
  const COLOURS = {
    "robotics": ["var(--cobalt)", "#fff"],
    "longer-lives": ["var(--tomato)", "#fff"],
    "strengthening": ["var(--mustard)", "#2B2B29", "#A87508"],
    "relationships": ["var(--teal)", "#fff"],
    "simple": ["var(--green)", "#fff"],
    "affordable": ["var(--pink)", "#2B2B29", "#C0406F"],
    "every-stage": ["var(--orange)", "#2B2B29", "#B9520E"]
  };
  // box labels: first a neutral reading of the brief, then the same phrase read for our group
  const LABELS = {
    read: {
      "robotics": "Present in the room", "longer-lives": "More years to live well", "strengthening": "People stay at the centre",
      "relationships": "The people around us", "simple": "Easy the first time", "affordable": "Within reach of most homes",
      "every-stage": "Changes across a lifetime"
    },
    ours: {
      "robotics": "A physical guide, not an app", "longer-lives": "Two lifespans", "strengthening": "Transfer of confidence",
      "relationships": "Circle of care", "simple": "Nothing new to learn", "affordable": "Within a family budget",
      "every-stage": "The cliff at 21"
    }
  };
  // what each box means for our team: shown on hover, focus or tap
  const MEANING = {
    read: {
      "robotics": "Robotics means something physical in the room: it can sense what is happening, decide what to do, and act. That is what sets it apart from an app or a screen.",
      "longer-lives": "People are living longer. The question is not only how many extra years, but whether those years stay healthy, independent and meaningful.",
      "strengthening": "The brief rules out replacing people. Technology should make the people in someone’s life more able, not stand in for them.",
      "relationships": "Family, friends, neighbours and the people paid to help. We looked at who is in a person’s circle, and how that circle changes over time.",
      "simple": "Usable the first time, by anyone, with no setup and no manual. Older people, and anyone under stress, should not have to learn something new.",
      "affordable": "Priced so ordinary households can own it, not just try it. We kept cost in view from the very start.",
      "every-stage": "Needs change from childhood to old age. We asked which moments of change are hardest, and who is left without support when they happen."
    },
    ours: {
      "every-stage": "At 21 or 22, school services end overnight. Parents take over full-time care just as they approach retirement.",
      "longer-lives": "An ageing parent and an autistic adult child who will most likely outlive them. Supporting one life without the other fails both.",
      "strengthening": "Parents don’t hand over care because nobody else feels ready. We want to pass on the parent’s confidence, not just their notes.",
      "relationships": "A sibling on Sundays, a grandparent who needs help too, a support worker in a new home. The people change; the care should not.",
      "robotics": "Help in the bathroom or kitchen, mid-routine, when the person helping cannot stop to read a binder or a phone.",
      "simple": "Usable by a tired parent at 9pm, and by an adult who communicates through taps and gestures.",
      "affordable": "Under $300, paid once, and reachable through disability funding families already use."
    }
  };
  const AREAS = {
    read: { "robotics": "b1", "longer-lives": "b2", "strengthening": "b3", "relationships": "b4", "simple": "b5", "affordable": "b6", "every-stage": "b7" },
    // our statement puts the phrases in a different order, so the boxes move to stay close to them
    ours: { "every-stage": "b1", "longer-lives": "b2", "strengthening": "b3", "relationships": "b4", "robotics": "b5", "simple": "b6", "affordable": "b7" }
  };
  const paint = (el, id) => { const c = COLOURS[id]; if (c) { el.style.setProperty("--c", c[0]); el.style.setProperty("--on", c[1]); } };

  /* ---------- Heads that open into two ideas ---------- */
  const minds = $("#minds");
  if (minds && TEAM.length) {
    minds.innerHTML = TEAM.map((p, i) => {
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

  /* ---------- Faces for the people we interviewed: illustrations, not their likeness ---------- */
  const VOICES = [
    { name: "Mother", skin: "#E3B696", hair: "long", glasses: true, top: "#7A4E8C", colour: "var(--pink)" },
    { name: "Parent", skin: "#9A6748", hair: "short", glasses: true, beard: true, jacket: "#3A3A38", top: "#E9E1D3", colour: "var(--cobalt)" },
    { name: "Specialist", skin: "#B07A55", hair: "long", top: "#1F6B4F", necklace: "#F2B52E", colour: "var(--green)" },
    { name: "Mother", skin: "#8E5A3B", hair: "long", top: "#C0392B", colour: "var(--teal)" }
  ];
  $$(".voice-face").forEach(el => { const v = VOICES[+el.dataset.face]; if (v && window.drawFigure) { el.innerHTML = window.drawFigure(v, 0, 1, { head: true }); el.style.setProperty("--c", v.colour); } });

  /* ---------- The prompt, built twice ---------- */
  function boardHTML(variant) {
    const read = variant === "read";
    const phrase = (id, text, red) => `<span class="term${red ? " red" : ""}" data-term="${id}" tabindex="0">${text}</span>`;
    const boxes = T.map(t => `<span class="box" data-term="${t.id}" tabindex="0" aria-describedby="tip-${variant}-${t.id}" style="grid-area:${AREAS[variant][t.id]}">${esc(LABELS[variant][t.id])}<span class="tip" role="tooltip" id="tip-${variant}-${t.id}">${esc(MEANING[variant][t.id])}</span></span>`).join("");
    return `<svg class="wires" aria-hidden="true"></svg>
      <span class="sticker">${read ? "Stanford’s prompt" : "Our problem statement"}</span>
      ${boxes}
      ${read ? "" : `<blockquote class="prompt">
        <p>When ${phrase("every-stage", "school services end around 21", 1)}, ${phrase("longer-lives", "ageing parents", 1)} of autistic young adults with high support needs become the whole support system. Everything about their child’s care lives in one head, so ${phrase("strengthening", "when the parent can no longer care,", 1)} ${phrase("relationships", "whoever steps in")}, a sibling or a support worker, starts from zero.</p>
        <p class="second">These families need help that is ${phrase("robotics", "there in the moment of care")}, ${phrase("simple", "simple")} enough for a tired parent and ${phrase("affordable", "affordable", 1)} on a reduced income.</p>
      </blockquote>`}
      ${read ? `<blockquote class="prompt">
        <p>How can ${phrase("robotics", "robotics")} support ${phrase("longer-lives", "longer lives", 1)} while ${phrase("strengthening", "strengthening, rather than replacing,", 1)} the ${phrase("relationships", "relationships and communities")} that make those lives worth living?</p>
        <p class="second">And how can ${phrase("simple", "simple")}, ${phrase("affordable", "affordable", 1)}, and socially supportive robotics solutions help people thrive at ${phrase("every-stage", "every stage of life", 1)}?</p>
        <footer>Stanford Center on Longevity, 2026–27 Design Challenge: Human-Centered Robotics for Longevity. <a href="https://longevity.stanford.edu/design-challenge/" target="_blank" rel="noopener noreferrer">Read the brief</a></footer>
      </blockquote>` : ""}`;
  }
  $$(".board").forEach(b => {
    b.innerHTML = boardHTML(b.dataset.variant);
    $$("[data-term]", b).forEach(el => paint(el, el.dataset.term));
    $$(".term, .box", b).forEach(el => {
      const on = v => { $$(`[data-term="${el.dataset.term}"]`, b).forEach(x => x.classList.toggle("on", v)); $(".wires", b).classList.toggle("dim", v); };
      ["mouseenter", "focus"].forEach(ev => el.addEventListener(ev, () => on(true)));
      ["mouseleave", "blur"].forEach(ev => el.addEventListener(ev, () => on(false)));
    });
    $$(".box", b).forEach(box => box.addEventListener("click", () => {
      const was = box.classList.contains("tip-open");
      $$(".box.tip-open").forEach(x => x.classList.remove("tip-open"));
      if (!was) box.classList.add("tip-open");
    }));
  });

  /* ---------- What we deduced ---------- */
  const grid = $("#deduce-grid");
  if (grid) grid.innerHTML = T.map(t => {
    const c = COLOURS[t.id];
    return `<li class="deduce" id="d-${t.id}" style="--c:${c[0]};--on:${c[1]};--ct:${c[2] || c[0]}">
      <h3>${esc(t.phrase.replace(/,$/, ""))}</h3>
      <span class="pill">${esc(LABELS.read[t.id])}</span>
      <p>${esc(t.general)}</p>
    </li>`;
  }).join("");

  /* ---------- Wires from each phrase to its box, per board ---------- */
  const NS = "http://www.w3.org/2000/svg";
  function drawWires(board) {
    const svg = $(".wires", board); svg.innerHTML = "";
    if (getComputedStyle(svg).display === "none") return;
    const b = board.getBoundingClientRect();
    const rel = r => ({ l: r.left - b.left, t: r.top - b.top, r: r.right - b.left, bt: r.bottom - b.top, cx: (r.left + r.right) / 2 - b.left, cy: (r.top + r.bottom) / 2 - b.top });
    const add = (d, id, thin) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("class", "wire" + (thin ? " thin" : "")); if (COLOURS[id]) p.style.setProperty("--c", COLOURS[id][0]); p.dataset.term = id; svg.appendChild(p); };
    const st = rel($(".sticker", board).getBoundingClientRect()), pr = rel($(".prompt p", board).getBoundingClientRect());
    add(`M${st.r + 4} ${st.cy} C${st.r + 60} ${st.cy}, ${pr.cx - 40} ${pr.t - 40}, ${pr.cx - 10} ${pr.t - 6}`, "sticker", true);
    $$(".box", board).forEach(box => {
      const id = box.dataset.term, term = $(`.term[data-term="${id}"]`, board); if (!term) return;
      const bx = rel(box.getBoundingClientRect());
      const tr = [...term.getClientRects()].map(rel).sort((a, c) => Math.hypot(a.cx - bx.cx, a.cy - bx.cy) - Math.hypot(c.cx - bx.cx, c.cy - bx.cy))[0];
      // start on the phrase's underline, end at the middle of the box (the box sits on top, so the line runs into it)
      const ul = tr.bt - 3, ex = bx.cx, ey = bx.cy;
      let sx, sy, c1, c2;
      if (bx.bt < tr.t - 30) { sx = tr.cx; sy = tr.t + 2; c1 = [sx, sy - 70]; c2 = [ex, ey + 90]; }
      else if (bx.t > tr.bt + 80) {
        // a phrase at the end of a line is reached from the side, so the line does not cross the words below it
        const pb = rel($(".prompt", board).getBoundingClientRect());
        if (bx.cx > tr.cx && tr.r > pb.r - 70) { sx = tr.r; sy = ul; c1 = [sx + 70, sy]; c2 = [ex, ey - 110]; }
        else if (bx.cx < tr.cx && tr.l < pb.l + 70) { sx = tr.l; sy = ul; c1 = [sx - 70, sy]; c2 = [ex, ey - 110]; }
        else { sx = tr.cx; sy = ul; c1 = [sx, sy + 80]; c2 = [ex, ey - 90]; }
      }
      else if (bx.r < tr.l) { sx = tr.l; sy = ul; c1 = [sx - 60, sy]; c2 = [ex + 90, ey]; }
      else { sx = tr.r; sy = ul; c1 = [sx + 60, sy]; c2 = [ex - 90, ey]; }
      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("cx", sx); dot.setAttribute("cy", sy); dot.setAttribute("r", 4.5); dot.setAttribute("class", "wire-dot");
      if (COLOURS[id]) dot.style.setProperty("--c", COLOURS[id][0]); dot.dataset.term = id;
      add(`M${sx} ${sy} C${c1[0]} ${c1[1]}, ${c2[0]} ${c2[1]}, ${ex} ${ey}`, id);
      svg.appendChild(dot);
    });
  }

  /* ---------- One thread, from our heads to the how-might-we ---------- */
  const journey = $("#journey"), jsvg = $("#journey-svg");
  let threads = [];   // [{el, len, cum: [[len, maxY]...]}]

  const cubic = (p0, p1, p2, p3, n = 36) => {
    const out = [];
    for (let k = 1; k <= n; k++) {
      const t = k / n, u = 1 - t;
      out.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
                u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
    }
    return out;
  };

  function drawJourney() {
    if (!journey || !jsvg) return;
    const J = journey.getBoundingClientRect(), W = J.width;
    const R = el => { const r = el.getBoundingClientRect(); return { top: r.top - J.top, bottom: r.bottom - J.top, left: r.left - J.left, right: r.right - J.left, h: r.height, w: r.width }; };
    const narrow = W < 700, g = narrow ? 12 : 26, gap = narrow ? 3.6 : 6.5, sw = narrow ? 2.6 : 4.2;
    const heads = $$(".mind .bust").map(R);
    const k0 = R($("#knot-0"));
    const C1 = [W / 2, k0.top + k0.h * 0.42];
    const R0 = Math.min(W * 0.36, 210, k0.h * 0.42);
    const turns = 1.35;

    // phase 1: four separate threads spiral in from the heads
    const starts = heads.map(h => [h.left + h.w / 2, h.bottom + 34]);
    const phase1 = starts.map(S => {
      const th0 = Math.atan2(S[1] - C1[1], S[0] - C1[0]);
      const P0 = [C1[0] + R0 * Math.cos(th0), C1[1] + R0 * Math.sin(th0)];
      const Tg = [-Math.sin(th0), Math.cos(th0)], k1 = Math.max(40, (P0[1] - S[1]) * 0.6), k2 = R0 * 0.55;
      const pts = [S, ...cubic(S, [S[0], S[1] + k1], [P0[0] - Tg[0] * k2, P0[1] - Tg[1] * k2], P0)];
      for (let k = 1; k <= 110; k++) {
        const t = k / 110, th = th0 + t * turns * 2 * Math.PI, r = R0 * (1 - t) + 4 * t;
        pts.push([C1[0] + r * Math.cos(th), C1[1] + r * Math.sin(th)]);
      }
      return pts;
    });

    // phase 2: one black line straight down the centre, through every gap between sections, to the how-might-we
    const ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#2B2B29";
    // leave breathing room where the line meets text and boxes
    const pad = narrow ? 16 : 26;
    const segs = [[[W / 2, C1[1]], [W / 2, k0.bottom - pad]]];
    $$(".knot").slice(1).map(R).forEach(k => segs.push([[W / 2, k.top + pad], [W / 2, k.bottom - pad]]));

    const H = J.height;
    jsvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    jsvg.style.height = H + "px";
    jsvg.innerHTML = "";
    const make = (pts, colour, width) => {
      const el = document.createElementNS(NS, "path");
      el.setAttribute("d", "M" + pts.map(q => q[0].toFixed(1) + " " + q[1].toFixed(1)).join(" L"));
      el.style.stroke = colour; el.style.strokeWidth = width;
      jsvg.appendChild(el);
      const cum = []; let len = 0, maxY = -1e9;
      pts.forEach((q, k) => { if (k) len += Math.hypot(q[0] - pts[k - 1][0], q[1] - pts[k - 1][1]); maxY = Math.max(maxY, q[1]); cum.push([len, maxY]); });
      el.style.strokeDasharray = len;
      return { el, len, cum };
    };
    // each gap gets one fine, straight line
    const strand = ([a, b]) => [a, b];
    threads = [
      ...TEAM.map((p, i) => make(phase1[i], p.colour, narrow ? 3 : 5)),
      ...segs.map(s => make(strand(s), ink, narrow ? 1.3 : 1.6))
    ];
    onScroll();
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function onScroll() {
    if (!threads.length) return;
    const J = journey.getBoundingClientRect();
    const reach = window.innerHeight * 0.72 - J.top;   // how far down the page the thread has grown
    threads.forEach(t => {
      let drawn = t.len;
      if (!reduce) {
        let lo = 0, hi = t.cum.length - 1;
        if (t.cum[hi][1] > reach) { while (lo < hi) { const m = (lo + hi) >> 1; if (t.cum[m][1] >= reach) hi = m; else lo = m + 1; } drawn = t.cum[lo][0]; }
      }
      t.el.style.strokeDashoffset = (t.len - drawn).toFixed(1);
    });
  }

  function redraw() { $$(".board").forEach(drawWires); drawJourney(); }
  redraw();
  let raf = 0;
  window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; onScroll(); }); }, { passive: true });
  window.addEventListener("resize", redraw);
  if (document.fonts) document.fonts.ready.then(redraw);
  window.addEventListener("load", redraw);
})();
