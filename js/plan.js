// Zakładka Plan: wybór dnia, trasa z przystankami i przejścia do opisów miejsc.
{
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  const spokojnie = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let plan = 0, dzien = 0, ostatni = null, skok = 0;

  // Po odświeżeniu strony zostaje ten sam dzień
  try {
    const [p, d] = (sessionStorage.getItem("plan") || "0,0").split(",").map(Number);
    if (PLANY[p]?.dni[d]) { plan = p; dzien = d; }
  } catch { /* tryb prywatny */ }

  const kadr = k => {
    const d = k.danie && !k.rysunek && JEDZENIE.find(x => x.nazwa === k.danie);
    return `<span class="kadr" aria-hidden="true">${d ? `<img src="img/jedzenie/${esc(d.zdjecie)}" alt="" loading="lazy">`
      : `<svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMax slice">${RYSUNKI[k.rysunek || k.id] || RYSUNKI.domyslny}</svg>`}${k.id ? Zwiedzone.para : ""}</span>`;
  };
  const przycisk = k => {
    if (k.id || k.danie) return `<button type="button" class="do-miejsca" data-krok>${k.danie ? "Zobacz danie i lokal" : "Zobacz miejsce"}</button>`;
    return `<a href="https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=${encodeURIComponent(k.cel)}" target="_blank" rel="noopener">Pokaż trasę</a>`;
  };

  const napis = b => b.stan === "opcja" ? esc(b.linki[0][0]) : "Zarezerwuj bilet";
  const rezerwuj = k => {
    const b = k.id && MIEJSCA.find(m => m.id === k.id)?.bilet;
    return b && (b.stan !== "opcja" || k.bilet) ? `<a class="rezerwuj" href="${esc(b.linki[0][1])}" target="_blank" rel="noopener" aria-label="${napis(b)}: ${esc(k.tytul)}">${napis(b)}</a>` : "";
  };
  const pora = k => (k.od ? `<time>${k.od}</time>${k.do ? ` do <time>${k.do}</time>` : ""}` : "") + (k.od && k.kiedy ? ", " : "") + (k.od ? esc(k.kiedy || "").toLowerCase() : esc(k.kiedy || ""));
  const dalej = k => k.dalej ? `<p class="dalej"><span class="godzina"><span class="tylko-czytnik">${k.odjazd ? "Odjazd" : "Wyjdź"} o </span>${k.do}</span><span><b aria-hidden="true">${k.odjazd ? "Odjazd." : "Wyjdź."}</b> ${esc(k.dalej)}</span></p>` : "";

  const rysuj = (kierunek = 1) => {
    const p = PLANY[plan], d = p.dni[dzien], nast = p.dni[dzien + 1];
    $("#wybor-planu").innerHTML = PLANY.map((x, i) => `<button type="button" data-plan="${i}" aria-pressed="${i === plan}">${esc(x.nazwa)}</button>`).join("");
    $("#wybor-dnia").innerHTML = p.dni.map((x, i) => `<button type="button" role="tab" id="dzien-${i}" data-dzien="${i}" aria-controls="dzien" aria-selected="${i === dzien}" tabindex="${i === dzien ? 0 : -1}"><b>${esc(x.dzien)}</b><span>${esc(x.tytul)}</span></button>`).join("");
    const pole = $("#dzien");
    pole.setAttribute("aria-labelledby", "dzien-" + dzien);
    pole.style.setProperty("--kier", kierunek);
    pole.innerHTML = `<p class="wstep">${esc(d.wstep)}</p>
      <ol class="trasa-dnia">${d.kroki.map((k, i) => `<li style="--i:${i}" data-nr="${i}" class="${k.id && Zwiedzone.ma(k.id) ? "byl" : ""}">${kadr(k)}
        <div><p class="pora">${pora(k)}</p><h3>${esc(k.tytul)}</h3><p>${esc(k.opis)}</p>${rezerwuj(k)}${przycisk(k)}</div>${dalej(k)}</li>`).join("")}</ol>
      ${d.powrot ? `<p class="powrot">${esc(d.powrot)}</p>` : ""}
      ${p.uwaga ? `<p class="uwaga">${esc(p.uwaga)}</p>` : ""}
      <p class="ile"><a href="#budzet">Ile to kosztuje?</a></p>
      ${nast ? `<button type="button" class="nastepny" data-dzien="${dzien + 1}">Następny dzień: ${esc(nast.tytul)}</button>` : ""}`;
    try { sessionStorage.setItem("plan", plan + "," + dzien); } catch { /* tryb prywatny */ }
    dispatchEvent(new Event("scroll"));
    document.dispatchEvent(new Event("plan"));
  };

  const naGore = el => {
    el.classList.remove("ukryj", "widac");
    el.querySelectorAll(".ukryj").forEach(x => x.classList.remove("ukryj", "widac"));
    scrollTo({ top: el.getBoundingClientRect().top + scrollY - 24, behavior: "instant" });
  };
  // Obraz z planu przelatuje na swoje miejsce na stronie (tam, gdzie przeglądarka to potrafi)
  const przejdz = async (zrodlo, cel, zmien) => {
    if (!document.startViewTransition || spokojnie) { zmien(); return; }
    if (zrodlo) zrodlo.style.viewTransitionName = "kadr";
    let c;
    const t = document.startViewTransition(() => {
      if (zrodlo) zrodlo.style.viewTransitionName = "";
      zmien(); c = cel(); if (c) c.style.viewTransitionName = "kadr";
    });
    try { await t.finished; } catch { /* przerwane następnym przejściem */ }
    if (c) c.style.viewTransitionName = "";
  };
  const gdzie = k => {
    if (k.danie) return $(`#jedzenie [data-danie="${k.danie}"]`);
    if (OKOLICA.some(o => o.id === k.id)) return $("#cel");
    return $(`#lista-miejsc [data-miejsce="${k.id}"]`);
  };

  $("#plan").addEventListener("click", e => {
    const p = e.target.closest("[data-plan]"), d = e.target.closest("[data-dzien]"), k = e.target.closest("[data-krok]");
    if (p && +p.dataset.plan !== plan) { plan = +p.dataset.plan; dzien = 0; rysuj(); $(`[data-plan="${plan}"]`).focus({ preventScroll: true }); }
    if (d && +d.dataset.dzien !== dzien) {
      const nowy = +d.dataset.dzien, dalej = d.classList.contains("nastepny"), kier = nowy > dzien ? 1 : -1;
      dzien = nowy; rysuj(kier);
      $(`#dzien-${dzien}`).focus({ preventScroll: true });
      if (dalej) $(matchMedia("(max-width: 900px)").matches ? "#wybor-dnia" : "#plan").scrollIntoView({ behavior: spokojnie ? "auto" : "smooth" });
    }
    if (k) {
      const li = k.closest("li"), krok = PLANY[plan].dni[dzien].kroki[li.dataset.nr];
      ostatni = li.dataset.nr;
      przejdz(li.querySelector(".kadr"), () => gdzie(krok).querySelector(".arkada, figure img"), () => {
        if (!krok.danie && !gdzie(krok)) $('#filtry [data-rodzaj="wszystkie"]').click();
        $("#lista-miejsc").classList.remove("zmiana");
        if (OKOLICA.some(o => o.id === krok.id)) $("#cel-" + krok.id).click();
        const cel = gdzie(krok);
        cel.closest(".ukryj")?.classList.remove("ukryj");
        naGore(cel);
        cel.classList.add("wskazane");
        setTimeout(() => cel.classList.remove("wskazane"), 2400);
        const h = cel.querySelector("h3"); h.tabIndex = -1; h.focus({ preventScroll: true });
        $("#do-planu").hidden = false;
        skok = performance.now();
      });
    }
  });
  $("#wybor-dnia").addEventListener("keydown", e => {
    const ile = PLANY[plan].dni.length, w = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!w) return;
    e.preventDefault();
    dzien = (dzien + w + ile) % ile; rysuj(w); $(`#dzien-${dzien}`).focus({ preventScroll: true });
  });
  $("#do-planu").addEventListener("click", () => {
    const li = () => $(`#dzien [data-nr="${ostatni}"]`), krok = PLANY[plan].dni[dzien].kroki[ostatni];
    przejdz(gdzie(krok)?.querySelector(".arkada, figure img"), () => li().querySelector(".kadr"), () => {
      scrollTo({ top: li().getBoundingClientRect().top + scrollY - innerHeight * .3, behavior: "instant" });
      li().querySelector("button").focus({ preventScroll: true });
      $("#do-planu").hidden = true;
    });
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(([x]) => { if (x.isIntersecting && performance.now() - skok > 1500) $("#do-planu").hidden = true; }).observe($("#plan"));
  document.addEventListener("zwiedzone", () => document.querySelectorAll("#dzien [data-nr]").forEach(li => {
    const k = PLANY[plan].dni[dzien].kroki[li.dataset.nr];
    li.classList.toggle("byl", !!k.id && Zwiedzone.ma(k.id));
  }));
  // Dla teraz.js: który plan widać i przełączenie na dzisiejszy dzień
  window.Plan = { teraz: () => ({ plan: PLANY[plan], dzien }), pokaz: d => { if (d !== dzien) { dzien = d; rysuj(); } } };
  rysuj();
}
