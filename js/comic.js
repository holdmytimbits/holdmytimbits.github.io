(function () {
  const C = window.COMIC, $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

  // one card per picture: the picture, then the words of the story under it
  const lines = p => {
    const out = [];
    (p.before || []).forEach(t => out.push(`<p class="r-cap">${esc(t)}</p>`));
    (p.overlays || []).filter(o => o.kind !== "feature").forEach(o =>
      out.push(`<p class="r-line r-${o.kind}">${o.who ? `<b>${esc(o.who)}:</b> ` : ""}“${esc(o.text)}”</p>`));
    (p.after || []).forEach(t => out.push(`<p class="r-cap">${esc(t)}</p>`));
    const tags = (p.overlays || []).filter(o => o.kind === "feature").map(o => `<span class="r-tag">${esc(o.text)}</span>`).join("");
    if (tags) out.push(`<p class="r-tags">${tags}</p>`);
    return out.join("");
  };
  const ratio = p => p.wide ? 2.1 : p.square ? 1 : 4 / 3;

  const cards = [];
  cards.push(`<li class="r-card" style="--r:1.78">
      <div class="r-art"><img src="${C.cast.img}" alt="${esc(C.cast.alt)}" loading="lazy"></div>
      <div class="r-text"><p class="r-chapter">The family</p>
        <p class="r-cap">${C.cast.people.map(p => `<b>${esc(p.name)}</b>: ${esc(p.note)}`).join(" ")}</p></div>
    </li>`);
  C.chapters.forEach(ch => ch.panels.forEach((p, i) => cards.push(`<li class="r-card" style="--r:${ratio(p)}">
      <div class="r-art"><img src="img/comic/${p.img}.webp" alt="${esc(p.alt)}" loading="lazy"></div>
      <div class="r-text">${i === 0 ? `<p class="r-chapter">${ch.n}. ${esc(ch.title)}</p>` : `<p class="r-chapter" aria-hidden="true">&nbsp;</p>`}${lines(p)}</div>
    </li>`)));
  const reel = $("#reel");
  reel.innerHTML = cards.join("");

  const items = [...reel.children], count = $("#reel-count");
  const current = () => { const x = reel.scrollLeft + 8; let k = 0; items.forEach((el, i) => { if (el.offsetLeft - reel.offsetLeft <= x) k = i; }); return k; };
  const show = () => { count.textContent = `${current() + 1} of ${items.length}`; };
  const go = d => { const k = Math.max(0, Math.min(items.length - 1, current() + d)); reel.scrollTo({ left: items[k].offsetLeft - reel.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); };
  $("#reel-prev").addEventListener("click", () => go(-1));
  $("#reel-next").addEventListener("click", () => go(1));
  reel.addEventListener("keydown", e => { if (e.key === "ArrowRight") { e.preventDefault(); go(1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); } });
  reel.addEventListener("scroll", () => requestAnimationFrame(show), { passive: true });
  show();
})();

/* Lights down: the page fades to dark while the story video plays */
(function () {
  const video = document.querySelector(".story-video");
  if (!video) return;
  const shade = document.createElement("div");
  shade.className = "lights-shade";
  shade.setAttribute("aria-hidden", "true");
  document.body.appendChild(shade);
  const dim = on => document.body.classList.toggle("lights-down", on);
  video.addEventListener("play", () => dim(true));
  video.addEventListener("pause", () => dim(false));
  video.addEventListener("ended", () => dim(false));
  shade.addEventListener("click", () => video.pause());
  document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("lights-down")) video.pause(); });
})();
