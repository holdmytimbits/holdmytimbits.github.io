/* Top bar on every page: the site menu on the left, Tomo's line logo in the middle. */
(function () {
  const PAGES = [
    ["index.html", "The team"],
    ["prompt.html", "The prompt and our research"],
    ["comic.html", "The story"],
    ["product.html", "The product"],
    ["business.html", "The business side"],
    ["build.html", "How we will build it"]
  ];
  // sections of the longer pages, listed under that page in the menu
  const SECTIONS = {
    "product.html": [["#product", "Product"], ["#docks", "The three docks"], ["#details", "Details"], ["#ergonomics", "Ergonomics"], ["#robot", "How it works"]],
    "business.html": [["#cost", "Cost and price"], ["#breakeven", "Unit economics"], ["#position", "The market"], ["#market", "Getting it to families"]],
    "build.html": [["#stages", "Stages"], ["#inside", "Inside"], ["#fabrication", "Fabrication"], ["#software", "Software"], ["#tests", "Tests"]]
  };
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  // Tomo in a single line: egg body, face band with two eyes, two light rings, dock
  const LOGO = `<svg class="tomo-logo" viewBox="0 0 64 72" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M32 6 C46 6 52 26 52 40 C52 52 43 58 32 58 C21 58 12 52 12 40 C12 26 18 6 32 6 Z"/>
    <path d="M27 9.5 Q32 8 37 9.5"/>
    <rect x="21" y="22" width="22" height="9" rx="4.5"/>
    <circle cx="28" cy="26.5" r="1.8" fill="currentColor" stroke="none"/>
    <circle cx="36" cy="26.5" r="1.8"/>
    <path d="M13.5 44 Q32 49 50.5 44"/>
    <path d="M18 54 Q32 58.5 46 54"/>
    <path d="M10 62 Q32 70 54 62 M10 62 Q10 58 16 57 M54 62 Q54 58 48 57"/>
  </svg>`;

  const bar = document.createElement("header");
  bar.className = "site-bar";
  bar.innerHTML = `
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu" aria-label="Open the site menu">
      <span></span><span></span><span></span>
    </button>
    <a class="logo-link" href="index.html" aria-label="Tomo, by Hold my Timbits: back to the start">${LOGO}</a>
    <nav class="site-menu" id="site-menu" hidden>
      <ol>${PAGES.map(([href, label]) => {
        const cur = href === here, subs = cur && SECTIONS[href] ? SECTIONS[href].filter(([id]) => document.querySelector(id)) : [];
        return `<li><a href="${href}"${cur ? ' aria-current="page"' : ""}>${label}</a>${subs.length ? `<ul class="sub">${subs.map(([id, l]) => `<li><a href="${id}">${l}</a></li>`).join("")}</ul>` : ""}</li>`;
      }).join("")}</ol>
    </nav>`;
  document.body.prepend(bar);

  const btn = bar.querySelector(".menu-btn"), menu = bar.querySelector(".site-menu");
  function set(open) {
    btn.setAttribute("aria-expanded", open);
    btn.setAttribute("aria-label", open ? "Close the site menu" : "Open the site menu");
    menu.hidden = !open;
    bar.classList.toggle("open", open);
  }
  btn.addEventListener("click", () => set(menu.hidden));
  menu.querySelectorAll(".sub a").forEach(a => a.addEventListener("click", () => set(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) { set(false); btn.focus(); } });
  document.addEventListener("click", e => { if (!menu.hidden && !bar.contains(e.target)) set(false); });
})();
