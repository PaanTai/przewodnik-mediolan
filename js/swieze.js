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

  // Przycisk „Odśwież”: zawsze pobiera stronę z serwera, z pominięciem pamięci telefonu
  const przycisk = document.querySelector("#odswiez"), wiesc = document.querySelector("#wiesc");
  let zniknie;
  const powiedz = t => { wiesc.textContent = t; clearTimeout(zniknie); zniknie = setTimeout(() => { wiesc.textContent = ""; }, 3500); };
  // Po przewinięciu zostaje sama ikona, żeby nie zasłaniać treści
  const maly = () => przycisk.classList.toggle("maly", scrollY > 80);
  addEventListener("scroll", maly, { passive: true });
  maly();
  przycisk.addEventListener("click", async () => {
    if (przycisk.getAttribute("aria-busy") === "true") return;
    przycisk.setAttribute("aria-busy", "true");
    try {
      const o = await fetch(location.href.split("#")[0], { cache: "reload" });
      if (!o.ok) throw 0;
      await o.text();
      try { sessionStorage.setItem("odswiezono", "1"); } catch { /* tryb prywatny */ }
      location.reload();
    } catch {
      przycisk.removeAttribute("aria-busy");
      powiedz("Nie udało się odświeżyć. Sprawdź internet.");
    }
  });
  try {
    if (sessionStorage.getItem("odswiezono")) { sessionStorage.removeItem("odswiezono"); powiedz("Masz najnowszą wersję strony."); }
  } catch { /* tryb prywatny */ }

  // Zapis strony w telefonie
  if ("serviceWorker" in navigator && /^(https:|http:\/\/localhost)/.test(location.href)) {
    navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => { /* bez zapisu strona działa jak dotąd */ });
    navigator.serviceWorker.ready.then(() => {
      document.querySelector("#offline-stan").innerHTML = "<b>✓ Zapisany w tym telefonie.</b> Plan, miejsca i jedzenie działają także w pociągu i w metrze. Mapa i trasy Google potrzebują sieci.";
    });
  }
  const bezSieci = () => powiedz("Jesteś bez internetu. Plan i miejsca działają dalej.");
  addEventListener("offline", bezSieci);
  if (!navigator.onLine) bezSieci();

  // Powrót do karty otwartej wcześniej
  document.addEventListener("visibilitychange", () => { if (!document.hidden) sprawdz(); });
  addEventListener("pageshow", e => { if (e.persisted) sprawdz(); });
}
