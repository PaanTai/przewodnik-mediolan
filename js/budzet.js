// Budżet: koszty z wybranego planu i własne wydatki. Zapis tylko na tym urządzeniu.
{
  const $ = s => document.querySelector(s), KLUCZ = "przewodnik-budzet";
  const esc = t => String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[z]);
  const euro = n => n.toLocaleString("pl-PL", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + "\u00a0€";
  let b = { osoby: 2, bez: [], wydatki: [] };
  try {
    const z = JSON.parse(localStorage.getItem(KLUCZ));
    if (z && z.osoby >= 1 && Array.isArray(z.bez) && Array.isArray(z.wydatki)) b = z;
  } catch { /* brak dostępu do pamięci */ }
  const zapisz = () => { try { localStorage.setItem(KLUCZ, JSON.stringify(b)); } catch { /* zostaje do zamknięcia strony */ } };
  const plan = () => Plan.teraz().plan;
  const klucz = id => plan().id + ":" + id;

  const licz = () => {
    const naOsobe = plan().koszty.reduce((s, [id, , , ile]) => s + (b.bez.includes(klucz(id)) ? 0 : ile), 0);
    const razem = naOsobe * b.osoby, wydane = b.wydatki.reduce((s, w) => s + w.ile, 0), reszta = razem - wydane;
    $("#osoby").textContent = b.osoby;
    $("[data-osoby='-1']").disabled = b.osoby === 1;
    $("#suma").innerHTML = `<b>${euro(razem)}</b> ${b.osoby === 1 ? "według planu" : `według planu, ${euro(naOsobe)} na osobę`}`;
    $("#budzet-pasek").style.width = (razem ? Math.min(100, wydane / razem * 100) : 0) + "%";
    $("#zostalo").textContent = !wydane ? "Nic jeszcze nie wydaliście." : `Wydane ${euro(wydane)}, ${reszta >= 0 ? "zostaje " + euro(reszta) : "ponad plan " + euro(-reszta)}.`;
  };
  const rysuj = () => {
    const dzialy = [...new Set(plan().koszty.map(k => k[1]))];
    $("#koszty").innerHTML = `<p class="wybrany">Plan: ${esc(plan().nazwa)}. Odznacz to, z czego rezygnujecie.</p>` + dzialy.map(d => `<h4>${esc(d)}</h4><ul>${plan().koszty.filter(k => k[1] === d).map(([id, , co, ile, uwaga]) => `
      <li><label><input type="checkbox" value="${id}"${b.bez.includes(klucz(id)) ? "" : " checked"}><span><b>${esc(co)}</b><span class="opis">${esc(uwaga)}</span></span><span class="kwota">${euro(ile)}</span></label></li>`).join("")}</ul>`).join("");
    licz();
  };
  const rysujWydatki = () => {
    $("#wydatki").innerHTML = b.wydatki.map((w, i) => `<li><span>${esc(w.co)}</span><span class="kwota">${euro(w.ile)}</span><button type="button" data-usun="${i}" aria-label="Usuń: ${esc(w.co)}">Usuń</button></li>`).join("");
    licz();
  };

  $("#koszty").addEventListener("change", e => {
    const k = klucz(e.target.value);
    b.bez = b.bez.filter(x => x !== k);
    if (!e.target.checked) b.bez.push(k);
    zapisz(); licz();
  });
  $("#budzet").addEventListener("click", e => {
    const o = e.target.closest("[data-osoby]"), u = e.target.closest("[data-usun]");
    if (o) { b.osoby = Math.min(20, Math.max(1, b.osoby + +o.dataset.osoby)); zapisz(); licz(); }
    if (u) { b.wydatki.splice(+u.dataset.usun, 1); zapisz(); rysujWydatki(); $("#wydatek [name=co]").focus({ preventScroll: true }); }
  });
  $("#wydatek").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target.elements, co = f.co.value.trim(), tekst = f.ile.value.replace(/[\s€]/g, "").replace(",", ".");
    const ile = Math.round(+tekst * 100) / 100;
    if (!co || !(ile > 0) || ile > 99999) { $("#blad").textContent = co ? "Wpisz kwotę, na przykład 4,50." : "Wpisz, na co poszły pieniądze."; (co ? f.ile : f.co).focus(); return; }
    $("#blad").textContent = "";
    b.wydatki.unshift({ co, ile });
    zapisz(); rysujWydatki(); e.target.reset(); f.co.focus({ preventScroll: true });
  });
  let ostatni = plan().id;
  document.addEventListener("plan", () => { if (plan().id !== ostatni) { ostatni = plan().id; rysuj(); } });
  rysuj(); rysujWydatki();
}
