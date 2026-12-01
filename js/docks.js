/* Three docks, three rooms: Tomo hops from dock to dock and each room switches to its own routine. */
(function () {
  const root = document.getElementById("docks-stage");
  if (!root) return;
  const ROOMS = [
    { key: "bedroom", name: "Bedroom", tex: "Raised dots", feel: "Small raised bumps in a grid.", routine: "Getting dressed, the evening wind-down, and a warm night light.", ring: "#35c184", light: "Green: Alex can run this one alone." },
    { key: "bathroom", name: "Bathroom", tex: "Ribs", feel: "Straight ridges side by side, which also grip a wet counter.", routine: "Bath time and teeth, step by step, in Mum’s voice.", ring: "#F2A33A", light: "Amber: a person must stay." },
    { key: "kitchen", name: "Kitchen", tex: "Waves", feel: "Soft rolling waves.", routine: "Meals, a snack, and medicine at the right time.", ring: "#35c184", light: "Green: this one can run alone." }
  ];
  const W = 400, DY = 286; // room width, top of each dock
  const ink = "#3d3833";
  const tex = i => {
    let s = "";
    if (i === 0) for (let k = 0; k < 9; k++) s += `<circle cx="${-48 + k * 12}" cy="${DY + 11}" r="2.4" fill="${ink}"/>`;
    if (i === 1) for (let k = 0; k < 13; k++) s += `<path d="M${-54 + k * 9} ${DY + 5}V${DY + 17}" stroke="${ink}" stroke-width="1.6"/>`;
    if (i === 2) s = `<path d="M-56 ${DY + 11} q7 -7 14 0 t14 0 t14 0 t14 0 t14 0 t14 0 t14 0 t14 0" fill="none" stroke="${ink}" stroke-width="1.8"/>`;
    return s;
  };
  const dock = i => `<g class="dk"><ellipse cx="0" cy="${DY}" rx="62" ry="10" fill="#E3DACB" stroke="${ink}" stroke-width="1.6"/><path d="M-62 ${DY}v20a62 10 0 0 0 124 0v-20" fill="#E3DACB" stroke="${ink}" stroke-width="1.6"/>${tex(i)}</g>`;
  const glyph = [
    // shirt
    `<path d="M-16 -12l9-6h14l9 6l7 10l-9 5l-4-5v24h-20v-24l-4 5l-9-5z" fill="#fff"/>`,
    // towel on a rail
    `<path d="M-20 -16h40" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M-13 -16h26v30q-13 6 -26 0z" fill="#fff"/>`,
    // cup and pill
    `<path d="M-18 -8h24v12a12 12 0 0 1 -24 0z" fill="#fff"/><path d="M6 -4q10 0 8 8q-1 5 -8 5" fill="none" stroke="#fff" stroke-width="3"/><rect x="10" y="-20" width="16" height="8" rx="4" fill="#fff" transform="rotate(-25 18 -16)"/>`
  ];
  const furniture = [
    // bedroom: window, bed, bedside table
    `<rect x="240" y="64" width="118" height="104" rx="6" fill="#DCE6EA" stroke="${ink}" stroke-width="1.6"/><path d="M299 64v104M240 116h118" stroke="${ink}" stroke-width="1.2"/>
     <path d="M24 300h150v-34q0-14-14-14h-122q-14 0-14 14z" fill="#B9C7D9" stroke="${ink}" stroke-width="1.6"/><rect x="30" y="236" width="52" height="24" rx="10" fill="#fff" stroke="${ink}" stroke-width="1.4"/><path d="M24 300v60M174 300v60" stroke="${ink}" stroke-width="1.6"/>
     <rect x="250" y="306" width="120" height="54" rx="4" fill="#D8C3A5" stroke="${ink}" stroke-width="1.6"/>`,
    // bathroom: towel rail with blue towel, tub, counter with sink
    `<path d="M30 92h90" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><path d="M42 92h66v74q-33 10 -66 0z" fill="#5B7FB5" stroke="${ink}" stroke-width="1.4"/>
     <path d="M14 262h150v38q0 26-26 26h-98q-26 0-26-26z" fill="#fff" stroke="${ink}" stroke-width="1.6"/><path d="M40 326v34M138 326v34" stroke="${ink}" stroke-width="1.6"/>
     <rect x="236" y="306" width="148" height="54" rx="4" fill="#E9E1D3" stroke="${ink}" stroke-width="1.6"/><path d="M350 306v-22h12" fill="none" stroke="${ink}" stroke-width="1.6"/>`,
    // kitchen: shelf with jars, kettle, counter with cabinets
    `<path d="M24 120h130" stroke="${ink}" stroke-width="2"/><rect x="34" y="92" width="22" height="28" rx="4" fill="#F2B52E" stroke="${ink}" stroke-width="1.2"/><rect x="66" y="98" width="18" height="22" rx="4" fill="#fff" stroke="${ink}" stroke-width="1.2"/><rect x="96" y="88" width="24" height="32" rx="5" fill="#C9D9C1" stroke="${ink}" stroke-width="1.2"/>
     <path d="M40 306q0-30 30-30h10q30 0 30 30z" fill="#E7A28C" stroke="${ink}" stroke-width="1.6"/><path d="M110 290q14 0 14-12" fill="none" stroke="${ink}" stroke-width="1.6"/>
     <rect x="20" y="306" width="364" height="54" rx="4" fill="#D8C3A5" stroke="${ink}" stroke-width="1.6"/><path d="M140 306v54M262 306v54M128 330h4M150 330h4M250 330h4M274 330h4" stroke="${ink}" stroke-width="1.4"/>`
  ];
  const DOCKX = [310, 310, 310]; // dock position inside each room
  const PROJ = [[150, 150], [180, 140], [205, 185]]; // where each room’s picture lands on the wall
  let svg = `<svg viewBox="0 0 1200 380" role="img" aria-labelledby="docks-title docks-cap" class="docks-svg">`;
  ROOMS.forEach((r, i) => {
    const x0 = i * W;
    svg += `<g class="room" data-i="${i}" transform="translate(${x0} 0)">
      <rect x="6" y="6" width="${W - 12}" height="354" rx="18" class="wall"/>
      <rect x="6" y="306" width="${W - 12}" height="54" class="floorband" fill="none"/>
      ${furniture[i]}
      <g class="proj" transform="translate(${PROJ[i][0]} ${PROJ[i][1]})">
        <path class="beam" d="M${DOCKX[i] - PROJ[i][0] - 2} ${DY - PROJ[i][1] - 80} L34 -30 L34 30 Z" />
        <rect x="-36" y="-36" width="72" height="72" rx="16" fill="#EE7A2F"/>${glyph[i]}
        <g fill="#EE7A2F"><circle cx="-12" cy="50" r="4"/><circle cx="0" cy="50" r="4" opacity=".4"/><circle cx="12" cy="50" r="4" opacity=".4"/></g>
      </g>
      <g transform="translate(${DOCKX[i]} 0)">${dock(i)}<text x="0" y="${DY + 44}" class="tlabel" text-anchor="middle">${r.tex}</text></g>
      <text x="24" y="40" class="rname">${r.name}</text>
    </g>`;
  });
  // Tomo, drawn standing on a dock at (0, DY)
  svg += `<g id="tomo" class="tomo"><g class="tomo-body">
      <path d="M0 ${DY - 116} C26 ${DY - 116} 44 ${DY - 76} 44 ${DY - 44} C44 ${DY - 16} 30 ${DY} 0 ${DY} C-30 ${DY} -44 ${DY - 16} -44 ${DY - 44} C-44 ${DY - 76} -26 ${DY - 116} 0 ${DY - 116}Z" fill="#F4F0E8" stroke="${ink}" stroke-width="1.8"/>
      <rect x="-11" y="${DY - 110}" width="22" height="5" rx="2.5" fill="#8E8C86"/>
      <rect x="-27" y="${DY - 88}" width="54" height="16" rx="8" fill="#E8CDB0" stroke="${ink}" stroke-width="1.2"/>
      <circle cx="-12" cy="${DY - 80}" r="4.4" fill="#2B2B29"/><circle cx="12" cy="${DY - 80}" r="4.4" fill="#F2C440" stroke="${ink}" stroke-width=".8"/>
      <path d="M-8 ${DY - 58}h16M-8 ${DY - 54}h16M-8 ${DY - 50}h16" stroke="#8E8C86" stroke-width="1.4"/>
      <path d="M-43 ${DY - 36} Q0 ${DY - 30} 43 ${DY - 36}" stroke="#9A7BFF" stroke-width="3" fill="none"/>
      <path class="ring2" d="M-34 ${DY - 10} Q0 ${DY - 4} 34 ${DY - 10}" stroke="#35c184" stroke-width="3" fill="none"/>
    </g></g>`;
  svg += `</svg>`;
  root.innerHTML = svg;

  const tomo = root.querySelector("#tomo"), rooms = [...root.querySelectorAll(".room")], ring = root.querySelector(".ring2");
  const btns = [...document.querySelectorAll("#docks-tabs button")], cap = document.getElementById("docks-cap");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cur = -1, timer = null;
  const pos = i => [i * W + DOCKX[i], 0];
  function land(i) {
    rooms.forEach((r, k) => r.classList.toggle("on", k === i));
    btns.forEach((b, k) => b.setAttribute("aria-selected", k === i));
    ring.setAttribute("stroke", ROOMS[i].ring);
    cap.innerHTML = `<b>${ROOMS[i].name} dock, ${ROOMS[i].tex.toLowerCase()}.</b> ${ROOMS[i].routine} <span>Texture: ${ROOMS[i].feel}</span><span>${ROOMS[i].light}</span>`;
  }
  function go(i) {
    if (i === cur) return;
    const [x1, y1] = cur < 0 ? pos(i) : pos(cur), [x2] = pos(i);
    rooms.forEach(r => r.classList.remove("on"));
    if (cur < 0 || still) { tomo.style.transform = `translate(${x2}px, 0px)`; cur = i; land(i); return; }
    const a = tomo.animate([
      { transform: `translate(${x1}px, 0px)` },
      { transform: `translate(${x1}px, -46px)`, offset: .18 },
      { transform: `translate(${x2}px, -46px)`, offset: .78 },
      { transform: `translate(${x2}px, 0px)` }
    ], { duration: 1400, easing: "ease-in-out", fill: "forwards" });
    cur = i;
    a.onfinish = () => { tomo.style.transform = `translate(${x2}px, 0px)`; a.cancel(); land(i); };
  }
  let visible = false, resumeAt = 0;
  function tick() { if (visible && Date.now() >= resumeAt) go((cur + 1) % 3); }
  btns.forEach((b, i) => b.addEventListener("click", () => { resumeAt = Date.now() + 9000; go(i); }));
  go(0);
  if (!still) {
    setInterval(tick, 3800);
    if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; }), { threshold: .25 }).observe(root);
    else visible = true;
  }
})();
