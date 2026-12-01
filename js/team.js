/* Team Timbits: data and flat caricatures, drawn in SVG (viewBox 0 0 220 460). */
(function () {
  const TEAM = [
    {
      id: "daryl", uni: "Rotman School of Management, University of Toronto", minds: ["Who would pay for it?", "Where is the gap in the market?"], name: "Daryl Patrick Ruiz", role: "Strategy and finance",
      bio: "Manager, Strategic Initiatives at BMO. Rotman MBA ’28. Before that: Deloitte, Unilab and Unilever.",
      from: "Manila, Philippines", now: "Toronto, Canada", link: "https://www.linkedin.com/in/dpruiz",
      skin: "#C99572", hair: "short", glasses: true, beard: true,
      jacket: "#1F2A4A", top: "#BDB8AE", legs: "#1B2440", shoes: "#8A4B26", lanyard: true,
      outer: "wave", colour: "var(--cobalt)"
    },
    {
      id: "oas", uni: "Parsons School of Design, The New School", minds: ["Who gets left out of longer lives?", "Where do people need a hand every day?"], name: "Oas Rajvanshi", role: "Strategic designer",
      bio: "MS Strategic Design & Management, Parsons. Six years in B2B strategy and service design across Europe and the Gulf. Founder of CareGrid.",
      from: "Delhi, India", now: "New York, USA", link: "https://www.linkedin.com/in/oas-rajvanshi-028190179/",
      skin: "#C98E6B", hair: "long", glasses: false,
      jacket: null, top: "#1E1E1E", legs: "#E2B33C", shoes: "#6B3A22", wide: true, necklace: "#2E7D5B",
      colour: "var(--mustard)", on: "#2B2B29"
    },
    {
      id: "raaghavi", uni: "Parsons School of Design, The New School", minds: ["Ageing with independence", "Technology people trust"], name: "Raaghavi Sivaneson", role: "Creative strategist and UX researcher",
      bio: "MS Strategic Design & Management, Parsons. Co-founded the design consultancy Arcspazia; worked with Microsoft on inclusive design and AI; previously designed electric vehicles at Vega Innovations.",
      from: "Sri Lanka", now: "New York, USA", link: "https://www.linkedin.com/in/raaghavi-sivaneson",
      skin: "#A8714E", hair: "long", glasses: true,
      jacket: "#5A3A2A", cord: true, top: "#1E1E1E", legs: "#1E1E1E", shoes: "#111", wide: true,
      colour: "var(--tomato)"
    },
    {
      id: "harsha", uni: "Rotman School of Management, University of Toronto", minds: ["Can it be built?", "What will it cost?"], name: "Harsha Varthan, PMP", role: "Project leader",
      bio: "Project Leader II at Ontario Power Generation, delivering nuclear projects. Rotman MBA; B.Tech in Mechanical Engineering.",
      from: "India", now: "Toronto, Canada", link: "https://www.linkedin.com/in/harshavarthan-pmp",
      skin: "#8E5A3B", hair: "wavy", glasses: false,
      jacket: "#3B5176", check: true, top: "#F4F1EA", legs: "#33476A", shoes: "#5A3420", watch: true,
      outer: "down", colour: "var(--teal)"
    }
  ];

  function figure(p, i, n, opts) {
    opts = opts || {};
    const hairC = "#241914";
    const sleeve = p.jacket || p.top;
    const leftOuter = i === 0, rightOuter = i === n - 1;
    let s = "";

    // long hair sits behind the body
    if (p.hair === "long") s += `<path d="M78 96 Q72 52 110 50 Q148 52 142 96 Q150 150 146 214 Q140 226 128 214 Q132 170 128 140 L92 140 Q88 170 92 214 Q80 226 74 214 Q70 150 78 96Z" fill="${hairC}"/>`;

    if (opts.head) return headOnly(p, s, hairC);
    // legs and shoes
    if (p.wide) s += `<path d="M72 258 L106 258 L104 428 L64 428 Q66 340 72 258Z M114 258 L148 258 Q154 340 156 428 L116 428Z" fill="${p.legs}"/>`;
    else s += `<rect x="74" y="258" width="32" height="170" rx="9" fill="${p.legs}"/><rect x="114" y="258" width="32" height="170" rx="9" fill="${p.legs}"/>`;
    s += `<ellipse cx="86" cy="432" rx="24" ry="10" fill="${p.shoes}"/><ellipse cx="134" cy="432" rx="24" ry="10" fill="${p.shoes}"/>`;

    // arms (drawn before the torso so shoulders tuck in)
    const arm = (d, hx, hy, cls) => `<path d="${d}" fill="none" stroke="${sleeve}" stroke-width="22" stroke-linecap="round"/><circle class="${cls}" cx="${hx}" cy="${hy}" r="11" fill="${p.skin}"/>`;
    // left arm
    if (leftOuter && p.outer === "wave") s += arm("M76 154 Q46 128 44 74", 44, 60, "hand wave");
    else s += arm("M76 154 Q44 206 14 248", 8, 254, "hand hand-l");
    // right arm
    if (rightOuter && p.outer === "down") s += arm("M144 154 Q160 210 158 262", 158, 276, "hand");
    else s += arm("M144 154 Q176 206 206 248", 212, 254, "hand hand-r");
    if (p.watch) s += `<rect x="${rightOuter ? 149 : 197}" y="${rightOuter ? 252 : 236}" width="18" height="10" rx="3" fill="#1B1B1B" transform="rotate(${rightOuter ? 0 : 40} ${rightOuter ? 158 : 206} ${rightOuter ? 257 : 241})"/>`;

    // torso: shirt or top
    s += `<path d="M70 152 Q70 138 88 136 L132 136 Q150 138 150 152 L152 270 L68 270Z" fill="${p.top}"/>`;
    if (p.necklace) for (let k = 0; k < 9; k++) { const a = Math.PI * (0.15 + 0.7 * k / 8); s += `<circle cx="${(110 - 18 * Math.cos(a)).toFixed(1)}" cy="${(140 + 12 * Math.sin(a)).toFixed(1)}" r="2.6" fill="${p.necklace}"/>`; }
    if (p.lanyard) s += `<path d="M100 140 L106 222 M120 140 L114 222" stroke="#2B3A63" stroke-width="3"/><rect x="100" y="220" width="20" height="26" rx="3" fill="#F4F1EA"/>`;

    // blazer
    if (p.jacket) {
      s += `<path d="M70 152 Q70 138 88 136 L100 136 L106 196 L98 274 L66 274Z M150 152 Q150 138 132 136 L120 136 L114 196 L122 274 L154 274Z" fill="${p.jacket}"/>`;
      s += `<path d="M100 136 L92 170 L106 196 M120 136 L128 170 L114 196" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="2"/>`;
      if (p.cord) for (let x = 72; x < 150; x += 7) if (x < 100 || x > 120) s += `<line x1="${x}" y1="160" x2="${x}" y2="270" stroke="rgba(255,255,255,.12)" stroke-width="2"/>`;
      if (p.check) s += `<g stroke="rgba(255,255,255,.14)" stroke-width="1.5">${[170, 194, 218, 242].map(y => `<line x1="68" y1="${y}" x2="152" y2="${y}"/>`).join("")}${[80, 92, 128, 140].map(x => `<line x1="${x}" y1="146" x2="${x}" y2="272"/>`).join("")}</g>`;
    }

    s += face(p, hairC);

    return `<svg class="figure" viewBox="0 0 220 460" role="img" aria-label="Illustration of ${p.name}">${s}</svg>`;
  }

  function face(p, hairC) {
    let s = "";
    // neck and head
    s += `<rect x="100" y="114" width="20" height="26" rx="6" fill="${p.skin}"/>`;
    s += `<ellipse cx="110" cy="92" rx="30" ry="35" fill="${p.skin}"/>`;

    // hair on top
    if (p.hair === "long") s += `<path d="M80 96 Q80 52 110 52 Q140 52 140 96 Q136 72 112 66 Q114 76 104 82 Q92 86 80 96Z" fill="${hairC}"/>`;
    if (p.hair === "short") s += `<path d="M80 90 Q76 48 110 50 Q144 48 140 90 Q138 70 128 66 Q110 62 92 66 Q82 70 80 90Z" fill="${hairC}"/>`;
    if (p.hair === "wavy") s += `<path d="M80 92 Q74 64 86 56 Q90 44 104 48 Q114 40 126 48 Q140 48 140 62 Q146 74 140 92 Q136 72 124 70 Q112 74 100 68 Q88 72 80 92Z" fill="${hairC}"/>`;
    if (p.beard) s += `<path d="M99 106 Q110 101 121 106 Q110 108 99 106Z M104 119 Q110 117 116 119 L114 125 Q110 127 106 125Z" fill="${hairC}" opacity=".85"/>`;

    // face: kept minimal, in the flat style of the references
    s += `<circle cx="99" cy="92" r="2.6" fill="#241914"/><circle cx="121" cy="92" r="2.6" fill="#241914"/>`;
    s += `<circle cx="92" cy="104" r="6" fill="#E77F7F" opacity=".35"/><circle cx="128" cy="104" r="6" fill="#E77F7F" opacity=".35"/>`;
    s += `<path d="M101 109 Q110 ${p.beard ? 115 : 116} 119 109" fill="none" stroke="#241914" stroke-width="2.4" stroke-linecap="round"/>`;
    if (p.glasses) s += `<g fill="none" stroke="#241914" stroke-width="2.4"><circle cx="99" cy="92" r="9"/><circle cx="121" cy="92" r="9"/><path d="M108 92 L112 92"/></g>`;

    return s;
  }

  // bust for the "minds" row: shoulders, neck, head, hair, face
  function headOnly(p, s, hairC) {
    // start fresh: long hair is trimmed to the bust so it doesn't spill past the circle
    s = p.hair === "long" ? `<path d="M78 96 Q72 52 110 50 Q148 52 142 96 Q146 140 148 176 L72 176 Q74 140 78 96Z" fill="${hairC}"/>` : "";
    // shoulders
    s += `<path d="M58 176 Q60 140 92 134 L128 134 Q160 140 162 176Z" fill="${p.jacket || p.top}"/>`;
    if (p.jacket) s += `<path d="M100 134 L110 176 L120 134Z" fill="${p.top}"/>`;
    if (p.necklace) for (let k = 0; k < 9; k++) { const a = Math.PI * (0.15 + 0.7 * k / 8); s += `<circle cx="${(110 - 18 * Math.cos(a)).toFixed(1)}" cy="${(140 + 12 * Math.sin(a)).toFixed(1)}" r="2.6" fill="${p.necklace}"/>`; }
    // lower head, the opening, the face
    s += `<rect x="100" y="114" width="20" height="26" rx="6" fill="${p.skin}"/>`;
    s += `<ellipse cx="110" cy="92" rx="30" ry="35" fill="${p.skin}"/>`;
    if (p.beard) s += `<path d="M99 106 Q110 101 121 106 Q110 108 99 106Z M104 119 Q110 117 116 119 L114 125 Q110 127 106 125Z" fill="${hairC}" opacity=".85"/>`;
    s += `<circle cx="99" cy="92" r="2.6" fill="#241914"/><circle cx="121" cy="92" r="2.6" fill="#241914"/>`;
    s += `<circle cx="92" cy="104" r="6" fill="#E77F7F" opacity=".35"/><circle cx="128" cy="104" r="6" fill="#E77F7F" opacity=".35"/>`;
    s += `<path d="M101 109 Q110 ${p.beard ? 115 : 116} 119 109" fill="none" stroke="#241914" stroke-width="2.4" stroke-linecap="round"/>`;
    if (p.glasses) s += `<g fill="none" stroke="#241914" stroke-width="2.4"><circle cx="99" cy="92" r="9"/><circle cx="121" cy="92" r="9"/><path d="M108 92 L112 92"/></g>`;
    // top of the head and its hair
    let top = `<path d="M82.5 79 A30 35 0 0 1 137.5 79 Z" fill="${p.skin}"/>`;
    if (p.hair === "long") top += `<path d="M80 92 Q80 52 110 52 Q140 52 140 92 Q138 80 137 79 L83 79 Q81 84 80 92Z" fill="${hairC}"/>`;
    if (p.hair === "short") top += `<path d="M80 88 Q76 48 110 50 Q144 48 140 88 Q139 82 137 79 L83 79 Q81 82 80 88Z" fill="${hairC}"/>`;
    if (p.hair === "wavy") top += `<path d="M80 88 Q74 64 86 56 Q90 44 104 48 Q114 40 126 48 Q140 48 140 62 Q146 74 140 88 Q139 82 137 79 L83 79 Q81 82 80 88Z" fill="${hairC}"/>`;
    s += top;
    // the brain: grows out of the top of the head when the person is opened
    const lobes = [[93, 50, 10], [101, 40, 11], [113, 36, 11.5], [125, 40, 11], [131, 50, 10], [121, 54, 10], [102, 54, 10], [112, 47, 12]];
    let brain = lobes.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("");
    brain = `<g class="brain-fill">${brain}</g>`;
    brain += `<g class="brain-folds"><path d="M112 27 Q108 38 113 47 Q116 55 112 63"/><path d="M95 44 Q101 46 99 52 M104 34 Q99 40 104 44 M121 32 Q126 38 121 43 M128 46 Q123 49 126 55 M100 58 Q106 56 107 60 M118 59 Q120 55 125 58"/></g>`;
    s += `<g class="brain">${brain}</g>`;
    return `<svg class="bust" viewBox="40 34 140 140" aria-hidden="true">${s}</svg>`;
  }

  window.TEAM = TEAM;
  window.drawFigure = figure;
})();
