// Sprawdza, czy na serwerze jest nowsza wersja strony, i wtedy sama ją wczytuje.
{
  const moja = document.documentElement.dataset.wersja;
  const sprawdz = async () => {
    try {
      const o = await fetch("wersja.txt?t=" + Date.now(), { cache: "no-store" });
      const nowa = o.ok ? (await o.text()).trim() : "";
      if (!/^[0-9a-f]{10}$/.test(nowa) || nowa === moja || sessionStorage.getItem("wersja") === nowa) return;
      // Najpierw świeży dokument do pamięci przeglądarki, dopiero potem odświeżenie
      const strona = await (await fetch(location.pathname, { cache: "reload" })).text();
      if (!strona.includes(`data-wersja="${nowa}"`)) return;
      sessionStorage.setItem("wersja", nowa); // najwyżej jedna próba na wersję
      location.reload();
    } catch { /* bez sieci zostaje to, co jest */ }
  };
  sprawdz();
  // Powrót do karty otwartej wcześniej
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sprawdz(); });
  addEventListener("pageshow", e => { if (e.persisted) sprawdz(); });
}
