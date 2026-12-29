// Buduje stronę z treści zapisanej w dane.js.
{
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[z]));
  const mapy = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
  // Bez punktu startu Mapy Google prowadzą z miejsca, w którym jesteś
  const trasa = cel => "https://www.google.com/maps/dir/?api=1&travelmode=transit&destination=" + encodeURIComponent(cel);
  const lista = l => `<ul class="dojazd">${l.map(([czym, jak]) => `<li><b>${esc(czym)}</b> ${esc(jak)}</li>`).join("")}</ul>`;
  let start = "bergamo"; // skąd ruszamy: "bergamo" albo "mediolan"
  const kroki = o => start === "bergamo" ? o.zBergamo : o.dojazd;
  const wyborStartu = () => `<div class="start" role="group" aria-label="Skąd startujesz?">${[["bergamo", "Start z Bergamo"], ["mediolan", "Start z Mediolanu"]].map(([id, t]) =>
    `<button type="button" data-start="${id}" aria-pressed="${start === id}">${t}</button>`).join("")}</div>`;
  const trasaZBergamo = cel => start === "bergamo" ? zewn(trasa(cel) + "&origin=" + encodeURIComponent("Stazione di Bergamo"), "Trasa z Bergamo") : "";
  const dojazd = o => `<ul class="dojazd">${o.dojazd.map(([czym, jak]) => `<li><b>${esc(czym)}</b> ${esc(jak)}</li>`).join("")}</ul>`;
  const zewn = (url, tekst) => `<a href="${esc(url)}" target="_blank" rel="noopener">${tekst}</a>`;

  const bilet = o => o.bilet ? `<div class="bilet"><p><b>${REZERWACJA[o.bilet.stan]}.</b> ${esc(o.bilet.opis)}</p>
    <p class="rezerwacje">${o.bilet.linki.map(([t, url]) => `<a class="rezerwuj" href="${esc(url)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}</p></div>` : "";

  const APARAT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4ZM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/></svg>';
  const foto = o => FOTO[o.id] ? `<details class="foto"><summary>${APARAT}${FOTO[o.id].length > 1 ? "Najlepsze zdjęcia" : "Najlepsze zdjęcie"}</summary><ul>${FOTO[o.id].map(([gdzie, kadr, kiedy, szukaj]) =>
    `<li><b>${esc(gdzie)}</b><span>${esc(kadr)}</span><span class="swiatlo">${esc(kiedy)}</span>${zewn(mapy(szukaj), "Pokaż punkt na mapie")}</li>`).join("")}</ul></details>` : "";

  // Miejsca i filtry
  const pokazMiejsca = rodzaj => {
    $("#lista-miejsc").innerHTML = MIEJSCA.filter(m => rodzaj === "wszystkie" || m.rodzaj === rodzaj).map((m, i) => `
      <li data-miejsce="${m.id}" class="${Zwiedzone.ma(m.id) ? "byl" : ""}" style="--i:${i}">
        <div class="arkada" aria-hidden="true"><svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMax slice">${RYSUNKI[m.id] || RYSUNKI.domyslny}</svg>${Zwiedzone.para}</div>
        <div class="naglowek"><h3>${esc(m.nazwa)}</h3>${Zwiedzone.przycisk(m.id)}</div>
        <div class="tresc"><p>${esc(m.opis)}</p>
        <p class="rada">${esc(m.rada)}</p>${bilet(m)}${foto(m)}
        <h4>Jak dojechać</h4>${dojazd(m)}
        <p class="linki">${zewn(trasa(m.nazwa + ", Milano"), "Trasa z Twojego miejsca")}${zewn(mapy(m.nazwa + ", Milano"), "Pokaż na mapie")}${m.www ? zewn(m.www, "Oficjalna strona") : ""}</p></div>
      </li>`).join("");
  };
  pokazMiejsca("wszystkie");
  $("#filtry").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll("#filtry button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $("#lista-miejsc").classList.add("zmiana");
    pokazMiejsca(b.dataset.rodzaj);
  });

  // Para z mapą na rysunku po odhaczeniu
  document.addEventListener("zwiedzone", () => document.querySelectorAll("[data-miejsce]").forEach(li => {
    const jest = Zwiedzone.ma(li.dataset.miejsce);
    li.classList.toggle("stempel", jest && (li.classList.contains("stempel") || !li.classList.contains("byl")));
    li.classList.toggle("byl", jest);
  }));

  $("#lista-dzielnic").innerHTML = DZIELNICE.map(d =>
    `<li><h3>${esc(d.nazwa)} <small>${esc(d.dla)}</small></h3><p>${esc(d.opis)}</p></li>`).join("");

  const danie = d => `
    <li data-danie="${esc(d.nazwa)}">${d.zdjecie ? `<figure><img src="img/jedzenie/${esc(d.zdjecie)}" alt="${esc(d.nazwa)}" width="800" height="600" loading="lazy">
        <figcaption>${d.plik ? `Fot. ${zewn("https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(d.plik), esc(d.autor))}, ${esc(d.licencja)}` : "Rysunek"}</figcaption></figure>` : `<div class="bez-zdjecia" lang="it" aria-hidden="true">${esc(d.nazwa)}</div>`}
      <h3 lang="it">${esc(d.nazwa)}</h3><p>${esc(d.opis)}</p>
      <div class="lokal"><h4 lang="it">${esc(d.lokal)}</h4><p lang="it">${esc(d.adres)}</p><p>${esc(d.kiedy)}</p>
        <p class="linki">${zewn(trasa(d.lokal + ", " + d.adres + ", " + (d.miasto || "Milano")), "Jak dojechać")}${zewn(mapy(d.lokal + ", " + d.adres + ", " + (d.miasto || "Milano")), "Pokaż na mapie")}</p></div></li>`;

  const zMiasta = bergamo => JEDZENIE.filter(d => (d.miasto === "Bergamo") === bergamo).map(danie).join("");
  $("#dania").innerHTML = zMiasta(false);
  $("#dania-bergamo").innerHTML = zMiasta(true);

  // Mapa okolicy
  const pin = (o, klasa) => {
    const [x, y] = MAPA.naMapie(o.szer, o.dl), lewo = o.podpis === "l";
    return `<g class="${klasa}" ${o.id ? `data-id="${o.id}"` : ""} transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">
      <circle class="pole" r="30"/><circle class="kropka" r="${klasa === "stolica" ? 14 : 8}"/>
      <text x="${lewo ? -16 : 16}" y="7" text-anchor="${lewo ? "end" : "start"}">${esc(o.nazwa)}</text></g>`;
  };
  const [mx, my] = MAPA.naMapie(45.464, 9.190);
  $("#mapa").innerHTML = `
    <path class="rzeki" d="${MAPA.rzeki}"/><path class="jeziora" d="${MAPA.jeziora}"/><path class="granica" d="${MAPA.granica}"/>
    ${OKOLICA.map(o => { const [x, y] = MAPA.naMapie(o.szer, o.dl); return `<path class="trasa" pathLength="1" data-id="${o.id}" d="M${mx} ${my}L${x} ${y}"/>`; }).join("")}
    <text class="woda" x="275" y="205" text-anchor="end">Lago Maggiore</text>
    <text class="woda" x="560" y="150">Lago di Como</text>
    <text class="kraj" x="330" y="112" text-anchor="middle">Szwajcaria</text>
    <circle id="pociag" r="6" cx="${mx}" cy="${my}"/>
    ${pin({ nazwa: "Mediolan", szer: 45.464, dl: 9.190, podpis: "l" }, "stolica")}
    ${OKOLICA.map(o => pin(o, "cel")).join("")}`;

  const wybierz = id => {
    const o = OKOLICA.find(x => x.id === id);
    document.querySelectorAll("#mapa [data-id]").forEach(e => e.classList.toggle("wybrany", e.dataset.id === id));
    document.querySelectorAll("#cele button").forEach(e => e.setAttribute("aria-pressed", e.dataset.id === id));
    const [cx, cy] = MAPA.naMapie(o.szer, o.dl);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) $("#pociag").animate?.(
      [{ transform: "translate(0, 0)", opacity: 1 }, { transform: `translate(${cx - mx}px, ${cy - my}px)`, opacity: 1, offset: .9 }, { transform: `translate(${cx - mx}px, ${cy - my}px)`, opacity: 0 }],
      { duration: 1300, easing: "ease-in-out" });
    $("#cel").dataset.miejsce = o.id;
    $("#cel").classList.remove("stempel");
    $("#cel").classList.toggle("byl", Zwiedzone.ma(o.id));
    $("#cel").innerHTML = `<h3>${esc(o.nazwa)}</h3>${Zwiedzone.przycisk(o.id)}<p class="czas">${esc(start === "bergamo" ? o.czasZBergamo : o.czas)}</p>${Zwiedzone.para}
      <p>${esc(o.opis)}</p><p class="rada">${esc(o.rada)}</p>${bilet(o)}${foto(o)}
      <h4>Jak dojechać</h4>${wyborStartu()}${lista(kroki(o))}
      <p class="linki">${o.id === "bergamo" ? "" : trasaZBergamo(o.szer + "," + o.dl)}${zewn(trasa(o.szer + "," + o.dl), "Trasa z Twojego miejsca")}${zewn(mapy(o.nazwa === "Pawia" ? "Pavia, Italia" : o.nazwa + ", Italia"), "Pokaż na mapie")}${zewn("https://www.trenord.it/en/", "Rozkład pociągów")}</p>`;
  };
  $("#cele").innerHTML = OKOLICA.map(o => `<button type="button" id="cel-${o.id}" data-id="${o.id}">${esc(o.nazwa)}</button>`).join("");
  for (const s of ["#cele", "#mapa"]) $(s).addEventListener("click", e => {
    const c = e.target.closest("[data-id]");
    if (c) wybierz(c.dataset.id);
  });
  wybierz(OKOLICA[0].id);

  // Transport: wybór celu
  const opcje = l => l.map(o => `<option value="${o.id}">${esc(o.nazwa)}</option>`).join("");
  $("#dokad").innerHTML = `<optgroup label="Mediolan">${opcje(MIEJSCA)}</optgroup><optgroup label="Okolica">${opcje(OKOLICA)}</optgroup>`;
  const pokazDojazd = () => {
    const o = [...MIEJSCA, ...OKOLICA].find(x => x.id === $("#dokad").value);
    const cel = MIEJSCA.includes(o) ? o.nazwa + ", Milano" : o.szer + "," + o.dl;
    $("#skad").innerHTML = wyborStartu();
    $("#droga").innerHTML = lista(kroki(o)) + `<p class="linki">${o.id === "bergamo" ? "" : trasaZBergamo(cel)}${zewn(trasa(cel), "Trasa z Twojego miejsca")}</p>`;
    $("#baza").innerHTML = start === "bergamo" ? `<h3>Gdy śpisz w Bergamo</h3>${lista(BAZA_BERGAMO)}` : "";
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-start]");
    if (!b || b.dataset.start === start) return;
    const gdzie = b.closest("#cel") ? "#cel" : "#skad";
    start = b.dataset.start;
    pokazDojazd();
    wybierz($("#cele [aria-pressed=true]").dataset.id);
    $(`${gdzie} [data-start=${start}]`).focus({ preventScroll: true });
  });
  $("#dokad").addEventListener("change", pokazDojazd);
  pokazDojazd();

  const max = Math.max(...LOTNISKA.map(l => l.min));
  $("#lotniska").innerHTML = LOTNISKA.map(l => `
    <li><h4>${esc(l.nazwa)}</h4><div class="pasek"><i style="width:${l.min / max * 100}%"></i></div><b>${l.min} min</b>
      <p>${esc(l.jak)}. ${esc(l.cena[0].toUpperCase() + l.cena.slice(1))}.</p></li>`).join("");

  $("#slowka").innerHTML = ROZMOWKI.map(([pl, it, w]) =>
    `<div><dt>${esc(pl)}</dt><dd><b lang="it">${esc(it)}</b> <span>${esc(w)}</span></dd></div>`).join("");
}
