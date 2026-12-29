// Lista odhaczonych miejsc, zapisana w przeglądarce na tym urządzeniu.
const Zwiedzone = (() => {
  const KLUCZ = "przewodnik-zwiedzone";
  let lista = new Set();
  try { lista = new Set(JSON.parse(localStorage.getItem(KLUCZ)) || []); } catch { /* brak dostępu do pamięci */ }

  const odswiez = () => document.querySelectorAll("[data-zwiedzone]").forEach(b => {
    const jest = lista.has(b.dataset.zwiedzone);
    b.setAttribute("aria-pressed", jest);
    b.textContent = jest ? "✓ Zwiedzone" : "Odhacz";
  });
  const ustaw = (id, jest) => {
    jest ? lista.add(id) : lista.delete(id);
    try { localStorage.setItem(KLUCZ, JSON.stringify([...lista])); } catch { /* zostaje do zamknięcia strony */ }
    odswiez();
    document.dispatchEvent(new Event("zwiedzone"));
  };
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-zwiedzone]");
    if (b) ustaw(b.dataset.zwiedzone, !lista.has(b.dataset.zwiedzone));
  });

  return {
    // Para z mapą, pokazywana przy odhaczonych miejscach
    para: `<span class="bylismy"><span class="para"><img src="img/bylismy.svg" alt="" width="300" height="262" loading="lazy"></span><b>Byliśmy tu</b></span>`,
    pocztowka: nazwa => {
      const p = document.createElement("div");
      p.className = "pocztowka";
      p.setAttribute("role", "status");
      p.innerHTML = `<img src="img/bylismy.svg" alt="" width="300" height="262"><b>Byliśmy tu</b><span></span>`;
      p.lastChild.textContent = nazwa;
      document.body.append(p);
      setTimeout(() => p.remove(), 4000);
    },
    ma: id => lista.has(id),
    ustaw,
    przycisk: id => `<button type="button" class="odhacz" data-zwiedzone="${id}" aria-pressed="${lista.has(id)}">${lista.has(id) ? "✓ Zwiedzone" : "Odhacz"}</button>`
  };
})();
