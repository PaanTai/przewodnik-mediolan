// Przejścia: odsłanianie sekcji, głębia sceny, pasek postępu i podświetlenie zakładki.
{
  const spokojnie = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wszystkie = s => [...document.querySelectorAll(s)];

  // Odsłanianie przy przewijaniu
  if (!spokojnie && "IntersectionObserver" in window) {
    const odslon = new IntersectionObserver(w => w.forEach(x => {
      if (!x.isIntersecting) return;
      odslon.unobserve(x.target);
      x.target.classList.replace("ukryj", "widac");
      setTimeout(() => x.target.classList.remove("widac"), 1800);
    }), { rootMargin: "0px 0px -8% 0px" });
    wszystkie("h2:not(dialog h2, #dotarles h2), #lista-miejsc > li, #lista-dzielnic > li, .dania > li, .zwyczaje > div, #okolica .uklad > *, #lotniska > li, .ceny > div, .lista > li, #slowka > div").forEach(e => {
      e.style.setProperty("--k", Math.min([...e.parentElement.children].indexOf(e) % 4, 3));
      e.classList.add("ukryj");
      odslon.observe(e);
    });
  }

  // Scena odpoczywa, gdy jej nie widać (oszczędza baterię)
  const scena = document.querySelector(".scena");
  if ("IntersectionObserver" in window) new IntersectionObserver(([x]) => scena.classList.toggle("spi", !x.isIntersecting)).observe(scena);

  // Podświetlenie zakładki
  const zakladki = new Map(wszystkie("nav a").map(a => [document.querySelector(a.hash), a]));
  const nav = document.querySelector("nav");
  let aktywna = null;

  const warstwy = wszystkie("[data-glebia]"), postep = document.querySelector("#postep-strony"), trasaDnia = () => document.querySelector(".trasa-dnia");
  let czeka = false;
  const rysuj = () => {
    czeka = false;
    const y = scrollY, h = innerHeight;
    postep.style.transform = `scaleX(${Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - h))})`;
    if (!spokojnie) {
      if (y < h * 1.3) warstwy.forEach(e => { e.style.translate = `0 ${(y * e.dataset.glebia).toFixed(1)}px`; });
      { const o = trasaDnia(); const r = o.getBoundingClientRect(); o.style.setProperty("--droga", Math.max(0, Math.min(1, (h * .72 - r.top) / r.height)).toFixed(3)); }
    }
    let teraz = null;
    for (const [sekcja, a] of zakladki) if (sekcja.getBoundingClientRect().top < h * .4) teraz = a;
    if (teraz !== aktywna) {
      aktywna?.classList.remove("tu"); aktywna?.removeAttribute("aria-current");
      aktywna = teraz;
      if (teraz) {
        teraz.classList.add("tu"); teraz.setAttribute("aria-current", "true");
        nav.scrollTo({ left: teraz.offsetLeft - nav.offsetLeft - (nav.clientWidth - teraz.offsetWidth) / 2, behavior: spokojnie ? "auto" : "smooth" });
      }
    }
  };
  const zaplanuj = () => { if (!czeka) { czeka = true; requestAnimationFrame(rysuj); } };
  addEventListener("scroll", zaplanuj, { passive: true });
  addEventListener("resize", zaplanuj);
  rysuj();
}
