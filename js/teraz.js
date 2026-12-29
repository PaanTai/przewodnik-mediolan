// „Co teraz?”: w dniu wyjazdu pokazuje bieżący przystanek i odlicza do wyjścia.
// Data wyjazdu zostaje tylko w telefonie, na stronie jej nie ma.
{
  const $ = s => document.querySelector(s), KLUCZ = "przewodnik-start";
  const esc = t => String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  const TYDZIEN = ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"];
  const pole = $("#teraz"), pasek = $("#pasek-teraz");
  let start = null, zmiana = false, ostatnio = "", planWidac = false;
  try { start = localStorage.getItem(KLUCZ); } catch { /* brak dostępu do pamięci */ }
  if (!/^\d{4}-\d\d-\d\d$/.test(start || "")) start = null;

  // Zawsze czas włoski, niezależnie od ustawień telefonu
  const format = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const wloski = () => {
    const c = Object.fromEntries(format.formatToParts(new Date()).map(x => [x.type, x.value]));
    return { dzien: Date.parse(`${c.year}-${c.month}-${c.day}`) / 864e5, min: +c.hour * 60 + +c.minute };
  };
  const min = t => { const [g, m] = t.split(":"); return +g * 60 + +m; };
  const ile = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} godz.${m % 60 ? ` ${m % 60} min` : ""}`;
  const dni = n => n === 1 ? "1 dzień" : `${n} dni`;

  // Co się dzieje o danej minucie dnia
  const stan = (kroki, m) => {
    for (let i = 0; i < kroki.length; i++) {
      const k = kroki[i], od = min(k.od), doKiedy = k.do ? min(k.do) : od + 120;
      if (m < od) return i === 0
        ? { i, nad: "Dziś zaczynacie", co: k.tytul, kiedy: `Za ${ile(od - m)}, o ${k.od}` }
        : { i, nad: "W drodze", co: k.tytul, kiedy: `Bądźcie tam o ${k.od}, za ${ile(od - m)}`, jak: kroki[i - 1].dalej };
      if (m < doKiedy) return { i, nad: "Teraz", co: k.tytul, pilne: k.do && doKiedy - m <= 10, jak: k.dalej,
        kiedy: !k.do ? "Ostatni punkt dnia" : `${k.odjazd ? "Odjazd" : "Wyjdźcie"} za ${ile(doKiedy - m)}, o ${k.do}` };
    }
    return null;
  };

  const formularz = () => `<form><label for="data-startu">Kiedy zaczyna się Wasz wyjazd?</label>
    <p>W dniu podróży podpowiemy, gdzie teraz być i o której wyjść. Data zostaje tylko w tym telefonie.</p>
    <div class="przyciski"><input type="date" id="data-startu" required value="${start || ""}"><button>Zapisz</button>${start ? '<button type="button" data-anuluj>Anuluj</button>' : ""}</div></form>`;
  const zmien = '<button type="button" class="zmien" data-zmien>Zmień datę</button>';

  const rysuj = () => {
    const { plan, dzien } = Plan.teraz(), t = wloski();
    let html, s = null;
    if (!start || zmiana) html = formularz();
    else {
      const pierwszy = Date.parse(start) / 864e5, n = t.dzien - pierwszy, d = plan.dni[n], tyg = TYDZIEN[new Date(start).getUTCDay()];
      const zly = TYDZIEN.includes(plan.dni[0].dzien) && plan.dni[0].dzien !== tyg
        ? `<p class="ostrzezenie">Ten plan zaczyna się w dzień: ${plan.dni[0].dzien.toLowerCase()}, a wybrana data to ${tyg.toLowerCase()}. Godziny otwarcia mogą się nie zgadzać.</p>` : "";
      if (n < 0) html = `<p class="nad">Do wyjazdu</p><p class="co">${dni(-n)}</p><p><a href="#praktyczne">Zobacz listę przed wyjazdem</a></p>${zly}${zmien}`;
      else if (!d) html = `<p class="nad">Podróż za Wami</p><p class="co">Ciao, Italia!</p>${zmien}`;
      else {
        s = stan(d.kroki, t.min);
        html = s ? `<p class="nad">${s.nad}</p><p class="co">${esc(s.co)}</p><p class="kiedy">${s.kiedy}</p>${s.jak ? `<p>${esc(s.jak)}</p>` : ""}`
          : `<p class="nad">Na dziś to wszystko</p><p class="co">Buona notte</p>`;
        html += zly + zmien;
      }
      s = s && { ...s, dzien: n };
    }
    if (html !== ostatnio) { pole.innerHTML = html; ostatnio = html; }
    pole.classList.toggle("pilne", !!s?.pilne);
    document.querySelectorAll(".trasa-dnia li").forEach((li, i) => li.classList.toggle("teraz", !!s && s.dzien === dzien && i === s.i));
    pasek.hidden = !s || planWidac;
    if (s) pasek.innerHTML = `<b>${esc(s.co)}</b><span>${s.kiedy}</span>`;
    pasek.classList.toggle("pilne", !!s?.pilne);
  };
  // W dniu podróży od razu otwiera się właściwy dzień
  let pokazany = null;
  const dzisiaj = () => {
    const n = start ? wloski().dzien - Date.parse(start) / 864e5 : -1;
    if (n !== pokazany && Plan.teraz().plan.dni[n]) { pokazany = n; Plan.pokaz(n); }
    rysuj();
  };

  pole.addEventListener("submit", e => {
    e.preventDefault();
    start = $("#data-startu").value; zmiana = false; pokazany = null;
    try { localStorage.setItem(KLUCZ, start); } catch { /* zostaje do zamknięcia strony */ }
    dzisiaj();
  });
  pole.addEventListener("click", e => {
    if (!e.target.matches("[data-zmien], [data-anuluj]")) return;
    zmiana = e.target.matches("[data-zmien]"); rysuj();
    if (zmiana) $("#data-startu").focus();
  });
  document.addEventListener("plan", rysuj);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) dzisiaj(); });
  setInterval(dzisiaj, 15000);
  if ("IntersectionObserver" in window) new IntersectionObserver(([x]) => { planWidac = x.isIntersecting; rysuj(); }).observe($("#plan"));
  dzisiaj();
}
