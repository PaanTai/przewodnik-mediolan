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
    ma: id => lista.has(id),
    ustaw,
    przycisk: id => `<button type="button" class="odhacz" data-zwiedzone="${id}" aria-pressed="${lista.has(id)}">${lista.has(id) ? "✓ Zwiedzone" : "Odhacz"}</button>`
  };
})();
