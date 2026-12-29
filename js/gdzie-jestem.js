// Zakładka „Gdzie jestem?”: mapa z miejscami, lokalizacja i pytanie o odhaczenie.
{
  const $ = s => document.querySelector(s);
  const esc = t => String(t).replace(/[&<>"]/g, z => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[z]));
  const PUNKTY = [
    ...MIEJSCA.map(m => ({ ...m, promien: m.promien || 120 })),
    ...OKOLICA.map(o => ({ ...o, promien: o.promien || 1500, wycieczka: true }))
  ];
  const MEDIOLAN = { szer: 45.4660, dl: 9.1830 };
  const NAJGORSZA_DOKLADNOSC = 200; // metry; przy gorszym sygnale nie pytamy o odhaczenie
  let ja = null, mapa = null, obserwacja = null, wybrany = null, pytanie = null;
  const odlozone = new Set(); // „Jeszcze nie”: zapytamy znowu dopiero po powrocie w to miejsce

  const metry = (a, b) => {
    const r = Math.PI / 180, x = Math.sin((b.szer - a.szer) * r / 2), y = Math.sin((b.dl - a.dl) * r / 2);
    return 12742000 * Math.asin(Math.sqrt(x * x + Math.cos(a.szer * r) * Math.cos(b.szer * r) * y * y));
  };
  const odleglosc = m => m < 950 ? `${Math.round(m / 10) * 10} m` : `${(m / 1000).toLocaleString("pl", { maximumFractionDigits: m < 20000 ? 1 : 0 })} km`;
  const trasa = p => `<a href="https://www.google.com/maps/dir/?api=1&amp;destination=${p.szer},${p.dl}${p.wycieczka ? "&amp;travelmode=transit" : ""}" target="_blank" rel="noopener">Prowadź</a>`;

  // ── Lista i karta miejsca ──
  const pokazListe = () => {
    const lista = PUNKTY.map(p => ({ p, m: ja ? metry(ja, p) : null }));
    if (ja) lista.sort((a, b) => a.m - b.m);
    $("#tytul-listy").textContent = ja ? "Najbliżej Ciebie" : "Miejsca w przewodniku";
    $("#postep").textContent = `Zwiedzone: ${PUNKTY.filter(p => Zwiedzone.ma(p.id)).length} z ${PUNKTY.length}`;
    $("#blisko").innerHTML = lista.map(({ p, m }) => `
      <li><button type="button" class="nazwa" data-pokaz="${p.id}">${esc(p.nazwa)}</button>
        <span>${m === null ? (p.wycieczka ? "wycieczka" : "") : odleglosc(m)}</span>
        ${trasa(p)}${Zwiedzone.przycisk(p.id)}</li>`).join("");
  };
  const pokazKarte = () => {
    $("#karta").hidden = !wybrany;
    if (wybrany) $("#karta").innerHTML = `<h3>${esc(wybrany.nazwa)}</h3><button type="button" class="zamknij" aria-label="Zamknij">×</button>
      <p>${ja ? odleglosc(metry(ja, wybrany)) + " stąd w linii prostej" : esc(wybrany.czas || wybrany.dojazd[0][1])}</p><div>${Zwiedzone.przycisk(wybrany.id)}${trasa(wybrany)}</div>`;
  };
  const wybierz = id => { wybrany = PUNKTY.find(p => p.id === id) || null; pokazKarte(); };
  $("#blisko").addEventListener("click", e => {
    const b = e.target.closest("[data-pokaz]");
    if (!b) return;
    wybierz(b.dataset.pokaz);
    mapa?.pokaz(wybrany, 15);
    $("#mapa-miejsc").scrollIntoView({ block: "nearest" });
  });
  $("#karta").addEventListener("click", e => { if (e.target.closest(".zamknij")) wybierz(null); });

  // ── Mapa: Google (gdy jest klucz) albo OpenStreetMap ──
  const skrypt = src => new Promise((ok, blad) => {
    const s = document.createElement("script");
    s.src = src; s.async = true; s.onload = ok; s.onerror = blad;
    document.head.append(s);
  });
  const ZLOTO = "#d9b154", CZERN = "#0b0907", KREM = "#f3e8cd", NIEBIESKI = "#4aa3ff";

  const mapaGoogle = async () => {
    await new Promise((ok, blad) => {
      window.mapaGoogleGotowa = ok;
      skrypt(`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KLUCZ_GOOGLE_MAPS)}&loading=async&language=pl&callback=mapaGoogleGotowa`).catch(blad);
      setTimeout(blad, 12000);
    });
    const G = google.maps, poz = p => ({ lat: p.szer, lng: p.dl });
    const g = new G.Map($("#mapa-miejsc"), {
      center: poz(MEDIOLAN), zoom: 13, gestureHandling: "cooperative", streetViewControl: false, mapTypeControl: false, backgroundColor: CZERN, clickableIcons: false,
      styles: [
        { elementType: "geometry", stylers: [{ color: "#1a140b" }] },
        { elementType: "labels.text.fill", stylers: [{ color: "#c9b98f" }] },
        { elementType: "labels.text.stroke", stylers: [{ color: CZERN }] },
        { featureType: "road", elementType: "geometry", stylers: [{ color: "#3a2c12" }] },
        { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#5a4317" }] },
        { featureType: "water", elementType: "geometry", stylers: [{ color: "#4f3d18" }] },
        { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#241d0e" }] },
        { featureType: "poi.business", stylers: [{ visibility: "off" }] },
        { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2b2110" }] }
      ]
    });
    const znak = p => {
      const z = Zwiedzone.ma(p.id);
      return { icon: { path: G.SymbolPath.CIRCLE, scale: 13, fillColor: z ? ZLOTO : CZERN, fillOpacity: 1, strokeColor: ZLOTO, strokeWeight: 3 },
        label: z ? { text: "✓", color: CZERN, fontWeight: "700", fontSize: "15px" } : null };
    };
    const znaki = PUNKTY.map(p => {
      const m = new G.Marker({ map: g, position: poz(p), title: p.nazwa, ...znak(p) });
      m.addListener("click", () => wybierz(p.id));
      return [p, m];
    });
    let kropka, kolo;
    return {
      odswiez: () => znaki.forEach(([p, m]) => { const z = znak(p); m.setIcon(z.icon); m.setLabel(z.label); }),
      ja: p => {
        kropka ||= new G.Marker({ map: g, title: "Tu jesteś", zIndex: 999, icon: { path: G.SymbolPath.CIRCLE, scale: 9, fillColor: NIEBIESKI, fillOpacity: 1, strokeColor: "#fff", strokeWeight: 3 } });
        kolo ||= new G.Circle({ map: g, fillColor: NIEBIESKI, fillOpacity: .15, strokeWeight: 0, clickable: false });
        kropka.setMap(p ? g : null); kolo.setMap(p ? g : null);
        if (p) { kropka.setPosition(poz(p)); kolo.setCenter(poz(p)); kolo.setRadius(p.dokladnosc); }
      },
      pokaz: (p, z) => { g.setCenter(poz(p)); g.setZoom(z); }
    };
  };

  const mapaOSM = async () => {
    const css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "vendor/leaflet/leaflet.css";
    await Promise.all([new Promise(ok => { css.onload = css.onerror = ok; document.head.append(css); }), skrypt("vendor/leaflet/leaflet.js")]);
    const stary = $("#mapa-miejsc"), pole = document.createElement("div");
    pole.id = "mapa-miejsc"; pole.className = "osm"; stary.replaceWith(pole);
    const dotyk = matchMedia("(pointer: coarse)").matches, poz = p => [p.szer, p.dl];
    const g = L.map(pole, { dragging: !dotyk, scrollWheelZoom: false, zoomControl: false }).setView(poz(MEDIOLAN), 13);
    L.control.zoom({ position: "topright", zoomInTitle: "Przybliż", zoomOutTitle: "Oddal" }).addTo(g);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(g);
    g.createPane("ja").style.zIndex = 650; // kropka „tu jesteś” nad znakami miejsc
    g.getPane("ja").style.pointerEvents = "none";
    const ikona = p => L.divIcon({ className: "znak" + (Zwiedzone.ma(p.id) ? " byl" : ""), html: Zwiedzone.ma(p.id) ? "✓" : "", iconSize: [30, 30] });
    const znaki = PUNKTY.map(p => [p, L.marker(poz(p), { icon: ikona(p), title: p.nazwa, alt: p.nazwa }).addTo(g).on("click", () => wybierz(p.id))]);
    let kropka, kolo;
    return {
      odswiez: () => znaki.forEach(([p, m]) => m.setIcon(ikona(p))),
      ja: p => {
        if (!p) { kropka?.remove(); kolo?.remove(); kropka = kolo = null; return; }
        kolo ||= L.circle(poz(p), { radius: 1, stroke: false, fillColor: NIEBIESKI, fillOpacity: .18, interactive: false }).addTo(g);
        kropka ||= L.circleMarker(poz(p), { pane: "ja", radius: 9, color: "#fff", weight: 3, fillColor: NIEBIESKI, fillOpacity: 1, interactive: false }).addTo(g);
        kolo.setLatLng(poz(p)).setRadius(p.dokladnosc); kropka.setLatLng(poz(p));
      },
      pokaz: (p, z) => g.setView(poz(p), z)
    };
  };

  const naMape = (m) => { mapa = m; if (ja) { mapa.ja(ja); wysrodkuj(); } };
  const wlaczMape = async () => {
    // Google wywołuje tę funkcję, gdy odrzuci klucz.
    window.gm_authFailure = () => { console.warn("Mapy Google odrzuciły klucz, używam OpenStreetMap."); mapaOSM().then(naMape); };
    if (KLUCZ_GOOGLE_MAPS) try { return naMape(await mapaGoogle()); } catch { console.warn("Mapy Google się nie wczytały, używam OpenStreetMap."); }
    try { naMape(await mapaOSM()); } catch { $("#mapa-miejsc").textContent = "Nie udało się wczytać mapy. Lista miejsc działa dalej."; }
  };
  // Mapa wczytuje się dopiero, gdy ktoś się do niej zbliży.
  const czekaj = new IntersectionObserver(w => { if (w.some(x => x.isIntersecting)) { czekaj.disconnect(); wlaczMape(); } }, { rootMargin: "300px" });
  czekaj.observe($("#mapa-miejsc"));

  // ── Lokalizacja ──
  const wPoblizu = () => ja && Math.min(...PUNKTY.map(p => metry(ja, p))) < 30000;
  const wysrodkuj = () => { if (wPoblizu()) mapa?.pokaz(ja, 15); };
  const stan = (tekst, przycisk) => { $("#stan").textContent = tekst; $("#lokalizuj").textContent = przycisk; };

  const jestem = w => {
    const pierwszy = !ja;
    ja = { szer: w.coords.latitude, dl: w.coords.longitude, dokladnosc: w.coords.accuracy };
    stan(wPoblizu() ? `Widzimy Cię z dokładnością do ${odleglosc(ja.dokladnosc)}.` : `Do centrum Mediolanu masz ${odleglosc(metry(ja, MEDIOLAN))}. Na miejscu mapa pokaże Twoją okolicę.`,
      wPoblizu() ? "Pokaż mnie na mapie" : "Pokaż Mediolan");
    mapa?.ja(ja);
    if (pierwszy) wysrodkuj();
    pokazListe(); pokazKarte(); sprawdzMiejsca();
  };
  const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const JAK_ODBLOKOWAC = IOS ? "Otwórz Ustawienia, Prywatność i ochrona, Usługi lokalizacji i zezwól na nią swojej przeglądarce. Potem odśwież stronę."
    : /Android/.test(navigator.userAgent) ? "Dotknij ikony obok adresu strony, wejdź w Uprawnienia i włącz lokalizację. Sprawdź też, czy jest włączona w telefonie."
    : "Zezwól na nią w ustawieniach strony (ikona obok adresu) i spróbuj ponownie.";
  const nieMa = b => {
    if (b.code === 1) {
      navigator.geolocation.clearWatch(obserwacja); obserwacja = null; ja = null;
      mapa?.ja(null); pokazListe(); pokazKarte();
      stan(`Lokalizacja jest zablokowana. ${JAK_ODBLOKOWAC}`, "Spróbuj ponownie");
    } else if (!ja) stan("Nie udało się ustalić, gdzie jesteś. Sprawdź, czy telefon ma włączoną lokalizację.", "Spróbuj ponownie");
  };
  const OPCJE = { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 };
  const lokalizuj = () => {
    if (!navigator.geolocation) return stan("Ta przeglądarka nie obsługuje lokalizacji.", "Spróbuj ponownie");
    if (obserwacja !== null) navigator.geolocation.clearWatch(obserwacja);
    stan("Ustalam, gdzie jesteś…", "Spróbuj ponownie");
    obserwacja = navigator.geolocation.watchPosition(jestem, nieMa, OPCJE);
  };
  $("#lokalizuj").addEventListener("click", () => ja ? (wPoblizu() ? wysrodkuj() : mapa?.pokaz(MEDIOLAN, 13)) : lokalizuj());

  // Pytanie przy każdym wejściu na stronę
  const zgoda = $("#zgoda");
  $("#zgoda-tak").addEventListener("click", () => { zgoda.close(); lokalizuj(); });
  $("#zgoda-nie").addEventListener("click", () => zgoda.close());
  // Chwila na animację początku strony, potem pytanie.
  if (zgoda.showModal) setTimeout(() => { if (obserwacja === null) zgoda.showModal(); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1800); else zgoda.remove(); // bardzo stare przeglądarki: zostaje przycisk przy mapie

  // Telefon usypia lokalizację w tle, więc po powrocie na stronę włączamy ją od nowa.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden || obserwacja === null) return;
    navigator.geolocation.clearWatch(obserwacja);
    obserwacja = navigator.geolocation.watchPosition(jestem, nieMa, OPCJE);
  });

  // ── „Jesteś na miejscu. Odhaczyć?” ──
  const sprawdzMiejsca = () => {
    for (const id of odlozone) { const p = PUNKTY.find(x => x.id === id); if (metry(ja, p) > p.promien * 2) odlozone.delete(id); }
    if (pytanie && metry(ja, pytanie) > pytanie.promien * 2) zamknijPytanie();
    if (pytanie || ja.dokladnosc > NAJGORSZA_DOKLADNOSC) return;
    pytanie = PUNKTY.filter(p => !Zwiedzone.ma(p.id) && !odlozone.has(p.id) && metry(ja, p) <= p.promien)
      .sort((a, b) => metry(ja, a) - metry(ja, b))[0] || null;
    if (!pytanie) return;
    $("#dotarles-tytul").textContent = `Jesteś na miejscu: ${pytanie.nazwa}`;
    $("#dotarles").hidden = false;
    navigator.vibrate?.(200);
  };
  const zamknijPytanie = () => { pytanie = null; $("#dotarles").hidden = true; };
  $("#dotarles-tak").addEventListener("click", () => { const { id, nazwa } = pytanie; zamknijPytanie(); Zwiedzone.pocztowka(nazwa); Zwiedzone.ustaw(id, true); });
  $("#dotarles-nie").addEventListener("click", () => { odlozone.add(pytanie.id); zamknijPytanie(); if (ja) sprawdzMiejsca(); });

  document.addEventListener("zwiedzone", () => {
    mapa?.odswiez(); pokazListe(); pokazKarte();
    if (pytanie && Zwiedzone.ma(pytanie.id)) zamknijPytanie();
    if (ja) sprawdzMiejsca();
  });
  pokazListe();
}
