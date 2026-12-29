// Lista przed wyjazdem: odhaczanie zapisuje się na tym urządzeniu.
{
  const $ = s => document.querySelector(s), KLUCZ = "przewodnik-lista";
  let gotowe = new Set();
  try { gotowe = new Set(JSON.parse(localStorage.getItem(KLUCZ)) || []); } catch { /* brak dostępu do pamięci */ }
  const link = ([tekst, url]) => `<a href="${url}"${url.startsWith("tel:") ? "" : ' target="_blank" rel="noopener"'}>${tekst}</a>`;

  $("#przed").innerHTML = PRZED.map(g => `<div><h3>${g.kiedy}</h3><ul>${g.rzeczy.map(r => `
    <li><label><input type="checkbox" value="${r.id}"${gotowe.has(r.id) ? " checked" : ""}><span><b>${r.co}</b><span class="opis">${r.opis}</span></span></label>
      ${r.linki ? `<p class="linki">${r.linki.map(link).join("")}</p>` : ""}</li>`).join("")}</ul></div>`).join("");

  const pola = [...document.querySelectorAll("#przed input")];
  const licz = () => {
    const n = pola.filter(p => p.checked).length;
    $("#lista-postep").textContent = n === pola.length ? "Wszystko gotowe. Dobrej podróży!" : `Gotowe ${n} z ${pola.length}`;
    $("#lista-pasek").style.width = n / pola.length * 100 + "%";
  };
  $("#przed").addEventListener("change", e => {
    e.target.checked ? gotowe.add(e.target.value) : gotowe.delete(e.target.value);
    try { localStorage.setItem(KLUCZ, JSON.stringify([...gotowe])); } catch { /* zostaje do zamknięcia strony */ }
    licz();
  });
  licz();

  // Android sam podpowiada instalację, więc dajemy na nią przycisk
  let zaproszenie;
  addEventListener("beforeinstallprompt", e => { e.preventDefault(); zaproszenie = e; $("#zainstaluj").hidden = false; });
  $("#zainstaluj").addEventListener("click", () => { zaproszenie?.prompt(); $("#zainstaluj").hidden = true; });
}
