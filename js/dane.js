// ─────────────────────────────────────────────────────────────
//  TREŚĆ PRZEWODNIKA
//  Chcesz coś dodać lub poprawić? Zmień tylko ten plik.
//  Skopiuj istniejący wpis w nawiasach { ... }, i podmień tekst.
// ─────────────────────────────────────────────────────────────

// id: krótka, niepowtarzalna nazwa. Nie zmieniaj jej później, bo po niej zapamiętujemy „Zwiedzone”.
// rodzaj: "zabytki" | "sztuka" | "spacery"
// szer/dl: współrzędne geograficzne (w Mapach Google kliknij miejsce prawym przyciskiem)
// dojazd: lista par [środek transportu, opis]; pokazuje się przy miejscu i w sekcji Transport
// zBergamo: to samo dla osób, które startują z Bergamo
// promien: z ilu metrów strona ma zapytać, czy odhaczyć miejsce
// bilet: stan "wymagana" (bez rezerwacji nie wejdziesz), "warto" albo "opcja"; linki prowadzą na oficjalne strony sprzedaży.
// W Planie przycisk mają "wymagana" i "warto", a "opcja" tylko przy kroku z polem bilet: true.
const REZERWACJA = { wymagana: "Rezerwacja obowiązkowa", warto: "Warto zarezerwować", opcja: "Bilet, jeśli wchodzisz" };
const MIEJSCA = [
  { id: "duomo", nazwa: "Duomo", szer: 45.4642, dl: 9.1914, promien: 130, rodzaj: "zabytki",
    dojazd: [["Metro", "M1 lub M3, stacja Duomo. Wyjście jest na samym placu."], ["Tramwaj", "Linie 2, 3, 12, 14 i 16, przystanki przy Duomo."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M3 (żółta) z Centrale do stacji Duomo, bez przesiadki."]],
    opis: "Katedra, od której wszystko się tu zaczyna. Budowę rozpoczęto w 1386 roku i prowadzono przez niemal pięć stuleci. Najwyższa iglica ze złotą Madonniną sięga 108,5 m.",
    rada: "Wejdź na tarasy. Spaceruje się po dachu między iglicami, a przy dobrej pogodzie widać Alpy. Zwykle czynne 9–19, ostatnie bilety około 18.",
    bilet: { stan: "warto", opis: "Katedra z tarasami, około 26 € z windą i 22 € schodami. Wybierasz dzień.", linki: [["Zarezerwuj, wjazd windą", "https://ticket.duomomilano.it/en/eventi/duomo-e-terrazze-lift/"], ["Zarezerwuj, wejście schodami", "https://ticket.duomomilano.it/en/eventi/duomo-e-terrazze-stairs/"]] },
    www: "https://www.duomomilano.it" },
  { id: "wieczerza", nazwa: "Ostatnia Wieczerza", szer: 45.4658, dl: 9.1711, promien: 90, rodzaj: "sztuka",
    dojazd: [["Tramwaj", "Linia 16, przystanek Santa Maria delle Grazie, tuż przy wejściu."], ["Metro", "M1 Conciliazione albo M1 i M2 Cadorna, potem około 8 min pieszo."], ["Autobus", "Linie 50 i 169, przystanek Via Boccaccio."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M2 (zielona) z Centrale do Cadorna, potem około 8 min pieszo."]],
    opis: "Malowidło Leonarda da Vinci w dawnym refektarzu klasztoru Santa Maria delle Grazie. Wchodzi się w małych grupach, najwyżej 40 osób, na 15 minut.",
    rada: "W każdą środę o 12 dochodzi dodatkowa pula na następny tydzień. Bądź 30 minut przed czasem. W poniedziałki zamknięte.",
    bilet: { stan: "wymagana", opis: "Dla każdego, także dla niemowląt. Od 2027 roku 25 €, terminy znikają szybko.", linki: [["Zarezerwuj bilet", "https://lastsupper.shop/en/"]] },
    www: "https://cenacolovinciano.org/en/info/" },
  { id: "galleria", nazwa: "Galleria Vittorio Emanuele II", szer: 45.4656, dl: 9.1900, promien: 90, rodzaj: "zabytki",
    dojazd: [["Metro", "M1 lub M3, stacja Duomo, potem około 3 min pieszo."], ["Tramwaj", "Linia 1, przystanek Teatro alla Scala, po drugiej stronie pasażu."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M3 (żółta) z Centrale do stacji Duomo, potem około 3 min pieszo."]],
    opis: "XIX-wieczny pasaż pod szklanym dachem, łączący plac katedralny z placem przed La Scalą. Wejście jest bezpłatne.",
    rada: "Przyjdź rano, zanim zrobi się tłoczno, i spójrz w górę pod centralną kopułą." },
  { id: "scala", nazwa: "Teatro alla Scala", szer: 45.4675, dl: 9.1892, promien: 70, rodzaj: "sztuka",
    dojazd: [["Tramwaj", "Linia 1, przystanek Teatro alla Scala."], ["Metro", "M1 lub M3, stacja Duomo, potem około 7 min pieszo przez Gallerię."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M3 (żółta) z Centrale do Montenapoleone albo Duomo, potem około 7 min pieszo."]],
    opis: "Jedna z najsłynniejszych oper świata, otwarta w 1778 roku. Skromna fasada kryje złoto-czerwoną widownię.",
    rada: "Nie masz biletu na spektakl? Przy teatrze działa muzeum. Czynne zwykle codziennie od 9:30 do 17:30.",
    bilet: { stan: "opcja", opis: "Muzeum teatru, 12 €. Bilet kupisz też w kasie.", linki: [["Kup bilet do muzeum", "https://museoscala.vivaticket.it/"]] },
    www: "https://www.teatroallascala.org" },
  { id: "brera", nazwa: "Pinacoteca di Brera", szer: 45.4719, dl: 9.1881, promien: 90, rodzaj: "sztuka",
    dojazd: [["Metro", "M2 Lanza albo M3 Montenapoleone, potem około 7 min pieszo."], ["Tramwaj", "Linie 1, 2, 12 i 14, przystanek Via Cusani."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M2 (zielona) z Centrale do Lanza, potem około 7 min pieszo."]],
    opis: "Najważniejsza galeria malarstwa w mieście: Mantegna, Rafael, Caravaggio i „Pocałunek” Hayeza.",
    rada: "Czynna od wtorku do niedzieli, 8:30–19:15, ostatnie wejście o 18. Spóźnienie powyżej 15 minut oznacza utratę wejścia.",
    bilet: { stan: "wymagana", opis: "Wybierasz dzień i godzinę. Od 2027 roku 25 €.", linki: [["Zarezerwuj bilet", "https://pinacotecadibrera.eventim-inhouse.de/webshop/webticket/shop"]] },
    www: "https://pinacotecabrera.org/en/visit/hours/" },
  { id: "castello", nazwa: "Castello Sforzesco", szer: 45.4700, dl: 9.1786, promien: 170, rodzaj: "zabytki",
    dojazd: [["Metro", "M1 Cairoli, M1 i M2 Cadorna albo M2 Lanza. Z każdej stacji 5–7 min pieszo."], ["Tramwaj", "Linia 1, przystanek Cairoli."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M2 (zielona) z Centrale do Lanza albo Cadorna, potem 5–7 min pieszo."]],
    opis: "Zamek Sforzów z rozległymi dziedzińcami. W środku czeka Pietà Rondanini, ostatnia, niedokończona rzeźba Michała Anioła.",
    rada: "Dziedzińce są bezpłatne i otwarte codziennie od rana. Muzea od wtorku do niedzieli, 10–17:30.",
    bilet: { stan: "opcja", opis: "Tylko do muzeów. Na dziedzińce wchodzisz bez biletu.", linki: [["Bilety do muzeów", "https://www.milanocastello.it/en/visita/orari-biglietti-abbonamenti-e-card"]] },
    www: "https://www.milanocastello.it" },
  { id: "sempione", nazwa: "Parco Sempione i Arco della Pace", szer: 45.4740, dl: 9.1750, promien: 330, rodzaj: "spacery",
    dojazd: [["Tramwaj", "Linie 1 i 10, przystanek Arco della Pace, prosto pod łuk."], ["Metro", "M1 Cairoli lub M2 Lanza od strony zamku, potem spacer przez park, około 15 min do łuku."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M2 (zielona) z Centrale do Lanza albo Cadorna, potem spacer przez park, około 15 min do łuku."]],
    opis: "Park zaczyna się tuż za zamkiem. Na jego drugim końcu stoi Łuk Pokoju, przed którym wieczorem spotyka się pół miasta.",
    rada: "Połącz park z zamkiem w jeden spacer i zakończ go aperitivo przy łuku." },
  { id: "ambrogio", nazwa: "Sant’Ambrogio", szer: 45.4624, dl: 9.1758, promien: 100, rodzaj: "zabytki",
    dojazd: [["Metro", "M2 lub M4, stacja Sant’Ambrogio, potem około 4 min pieszo."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M2 (zielona) z Centrale do Sant’Ambrogio, potem około 4 min pieszo."]],
    opis: "Romańska bazylika patrona miasta, założona w IV wieku. Ma ceglany dziedziniec z arkadami i dużo spokojniejszą atmosferę niż Duomo.",
    rada: "To czynny kościół, więc zwiedzaj poza godzinami mszy i zakryj ramiona." },
  { id: "navigli", nazwa: "Navigli", szer: 45.4518, dl: 9.1755, promien: 350, rodzaj: "spacery",
    dojazd: [["Metro", "M2 Porta Genova, potem około 8 min pieszo."], ["Tramwaj", "Linie 3, 9 i 10, przystanek Piazza XXIV Maggio przy Darsenie. Linie 2, 9 i 10 jadą do Porta Genova."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M2 (zielona) z Centrale do Porta Genova, potem około 8 min pieszo."]],
    opis: "Dwa kanały, stare kamienice i mosty. Najładniej jest tu przed zachodem słońca, kiedy zapełniają się stoliki nad wodą.",
    rada: "Zwykle w ostatnią niedzielę miesiąca wzdłuż Naviglio Grande rozstawia się wielki targ antyków." },
  { id: "portanuova", nazwa: "Porta Nuova i Bosco Verticale", szer: 45.4850, dl: 9.1903, promien: 230, rodzaj: "spacery",
    dojazd: [["Metro", "M2 lub M5, stacja Garibaldi FS, albo M5 Isola. Około 4 min pieszo."], ["Tramwaj", "Linia 10, przystanek przy Garibaldi FS."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M2 (zielona) z Centrale do Garibaldi FS, potem około 4 min pieszo."]],
    opis: "Nowy Mediolan: wieżowce wokół placu Gae Aulenti i dwie wieże mieszkalne porośnięte drzewami.",
    rada: "Najlepszy widok na zielone wieże jest z parku Biblioteca degli Alberi." }
];

// Plany dnia. Każdy przystanek: kiedy, tytul, opis oraz jedno z pól:
//   id: miejsce lub wycieczka z tego pliku (przycisk przeniesie do jej opisu),
//   danie: nazwa z listy JEDZENIE (przeniesie do dania),
//   cel: adres dla Map Google, gdy miejsca nie ma na stronie.
// rysunek: nazwa z rysunki.js, gdy nie ma id ani dania.
// od, do: godzina przyjścia i wyjścia; dalej: jak i ile się jedzie do następnego przystanku
// odjazd: true, gdy „do” to godzina odjazdu pociągu, a nie wyjścia
const PLANY = [
  // Ułożony pod dni zamknięcia: w poniedziałek muzea są nieczynne
  { id: "bergamo", nazwa: "Trzy dni z Bergamo", uwaga: "Godziny pociągów pochodzą z rozkładu z grudnia 2026. Sprawdź je dzień wcześniej, bo mogą się zmienić.",
    // koszty na osobę w euro: [id, dział, nazwa, kwota, uwaga]
    koszty: [
      ["ivol", "Transport", "Io viaggio ovunque in Lombardia, 3 dni", 35.5, "Jeden bilet na pociągi, metro, kolejki i autobus na lotnisko w Bergamo. Osobne bilety to około 54 €."],
      ["duomo", "Bilety wstępu", "Duomo z tarasami, winda", 26, "Schodami około 22 €."],
      ["castello", "Bilety wstępu", "Muzea zamku Sforzów", 10, "Źródła podają 5 albo 10 €. Dziedzińce są bezpłatne."],
      ["campanone", "Bilety wstępu", "Dzwonnica Campanone", 9, "Razem z Palazzo del Podestà."],
      ["maggiore", "Bilety wstępu", "Santa Maria Maggiore", 5, "Kaplica Colleoni obok jest bezpłatna."],
      ["masuelli", "Jedzenie", "Obiad u Masuellego", 25, "Szacunek. Samo risotto kosztuje około 15 €."],
      ["navigli", "Jedzenie", "Kolacja nad kanałem", 25, "Szacunek."],
      ["como", "Jedzenie", "Obiad w Como", 20, "Szacunek."],
      ["giuliana", "Jedzenie", "Kolacja u Giuliany", 25, "Menu z winem, wodą, kawą i deserem. Tylko gotówka."],
      ["colombina", "Jedzenie", "Obiad w La Colombinie", 25, "Szacunek z opinii gości."],
      ["lody", "Jedzenie", "Lody w La Marianna", 4, "Szacunek."],
      ["sniadania", "Jedzenie", "Śniadania i kawa, 3 dni", 15, "Szacunek, około 5 € dziennie."] ], dni: [
    { dzien: "Niedziela", tytul: "Mediolan", wstep: "Katedra, zamek i wieczór nad kanałami.",
      powrot: "Spóźnisz się na 20:04? Następne pociągi do Bergamo odjeżdżają cztery minuty po każdej pełnej godzinie, ostatnie o 22:04 i 0:04.", kroki: [
      { od: "7:50", do: "8:02", odjazd: true, dalej: "O 8:51 jesteś na Milano Centrale. Potem metro M3 do stacji Duomo, około 15 min.", tytul: "Pociąg do Mediolanu", opis: "Bądź na dworcu w Bergamo 10 minut wcześniej, z kupionym biletem.", rysunek: "pociag", cel: "Stazione di Bergamo" },
      { od: "9:15", do: "11:00", dalej: "Pasaż zaczyna się przy placu, 3 min pieszo.", tytul: "Duomo", opis: "Najpierw tarasy, zanim zrobi się tłoczno, potem wnętrze katedry.", id: "duomo" },
      { od: "11:05", do: "11:50", dalej: "Komunikacją miejską około 30 min. Zostaje chwila zapasu.", tytul: "Galleria i La Scala", opis: "Przejdź pasażem pod szklanym dachem na plac przed operą.", id: "galleria" },
      { od: "12:30", do: "14:10", dalej: "Komunikacją miejską około 40 min.", kiedy: "Obiad", tytul: "Risotto u Masuellego", opis: "W niedzielę trattoria działa tylko od 12:30 do 14:30. Zarezerwuj stolik na 12:30.", danie: "Risotto alla milanese" },
      { od: "14:50", do: "16:00", dalej: "Około 15 min pieszo.", tytul: "Castello Sforzesco", opis: "Dziedzińce zamku i Pietà Rondanini, ostatnia rzeźba Michała Anioła. Muzea są w niedzielę czynne do 17:30.", id: "castello", bilet: true },
      { od: "16:15", do: "16:45", dalej: "Metro M2 do Porta Genova i spacer, razem około 20 min.", tytul: "Sant’Ambrogio", opis: "W niedzielę zwiedzanie tylko od 15 do 17.", id: "ambrogio" },
      { od: "17:05", do: "19:15", dalej: "Metro M2 z Porta Genova na Centrale, z dojściem około 30 min.", tytul: "Navigli", opis: "Zachód słońca i kolacja nad wodą. W ostatnią niedzielę miesiąca do 18:30 trwa tu targ antyków.", id: "navigli" },
      { od: "19:45", do: "20:04", odjazd: true, dalej: "W Bergamo jesteś około 20:53.", tytul: "Pociąg do Bergamo", opis: "Z dworca Milano Centrale. Na koniec dnia masz jeszcze kwadrans zapasu.", rysunek: "pociag", cel: "Milano Centrale" } ] },
    { dzien: "Poniedziałek", tytul: "Jezioro Como", wstep: "Muzea w Mediolanie są zamknięte, więc jedziemy nad wodę.",
      powrot: "Spóźnisz się na 16:36? Kolejne pociągi do Milano Centrale odjeżdżają o 17:36 i 18:36. Wtedy przesuń kolację o godzinę.", kroki: [
      { od: "7:50", do: "8:02", odjazd: true, dalej: "O 8:51 przesiadka na Milano Centrale. Pociąg RE80 do Como odjeżdża o 9:44 i dojeżdża o 10:23.", tytul: "Pociąg nad jezioro", opis: "Między pociągami masz prawie godzinę, w sam raz na śniadanie na dworcu.", rysunek: "pociag", cel: "Stazione di Bergamo" },
      { od: "10:40", do: "13:45", dalej: "Promenadą do dolnej stacji kolejki, około 10 min pieszo.", tytul: "Como", opis: "Marmurowa katedra, w poniedziałek otwarta dla zwiedzających od 10:30 do 17:30, promenada i obiad.", id: "como", rysunek: "como" },
      { od: "14:00", do: "15:45", dalej: "Kolejką na dół 7 min, potem około 25 min pieszo na dworzec San Giovanni.", tytul: "Kolejka do Brunate", opis: "Kursuje co 15 minut i wjeżdża na punkt widokowy. Po zimowym przeglądzie rusza 1 marca 2027.", rysunek: "brunate", cel: "Funicolare Como Brunate" },
      { od: "16:20", do: "16:36", odjazd: true, dalej: "O 17:16 przesiadka na Milano Centrale. Pociąg o 18:04 dojeżdża do Bergamo około 18:53. Do trattorii idzie się stamtąd około 20 min.", tytul: "Pociąg powrotny", opis: "Z dworca Como San Giovanni do Milano Centrale.", rysunek: "pociag", cel: "Como San Giovanni" },
      { od: "19:30", kiedy: "Kolacja", tytul: "Casoncelli w Bergamo", opis: "Trattoria D’Ambrosio da Giuliana, Via Broseta 58. Kuchnia rusza o 19:30, płatność tylko gotówką.", danie: "Casoncelli" } ] },
    { dzien: "Wtorek", tytul: "Bergamo", wstep: "Górne Miasto bez pośpiechu i bez dojazdów.",
      powrot: "Wyjeżdżasz późno? Zamiast tego wróć do Mediolanu na Pinakotekę Brera i Porta Nuova.", kroki: [
      { od: "9:30", do: "11:00", dalej: "Dwie minuty pieszo, przez łuk pod ratuszem.", tytul: "Città Alta", opis: "Z Dolnego Miasta wyrusz około 9:10 i wjedź kolejką. Najpierw Piazza Vecchia, a o 10 otwiera się dzwonnica Campanone.", id: "bergamo", rysunek: "bergamo" },
      { od: "11:05", do: "12:25", dalej: "Około 15 min pieszo przez Górne Miasto.", tytul: "Santa Maria Maggiore", opis: "Zacznij od kaplicy Colleoni obok, bo o 12:30 zamyka się na przerwę. Bazylika jest otwarta od 9 do 18.", rysunek: "colleoni", cel: "Cappella Colleoni, Bergamo" },
      { od: "12:45", do: "14:15", dalej: "Około 5 min pieszo.", kiedy: "Obiad", tytul: "Trattoria La Colombina", opis: "Via Borgo Canale 12. Zarezerwuj stolik na 12:45 kilka dni wcześniej.", danie: "Polenta e formaggio", rysunek: "casoncelli" },
      { od: "14:20", do: "16:00", dalej: "Z Colle Aperto zjedziesz autobusem linii 1 pod dworzec. Na lotnisko dolicz z dworca około 20 min.", tytul: "Lody i weneckie mury", opis: "Stracciatella w La Marianna przy Colle Aperto, a potem spacer po murach.", danie: "Gelato stracciatella" } ] } ] },
  { id: "mediolan", nazwa: "Dwa dni w Mediolanie",
    koszty: [
      ["miasto", "Transport", "Bilet miejski na 24 godziny, 2 razy", 15.2, "Bez dojazdu do Mediolanu. Pociąg z Bergamo to 6,30 € w jedną stronę."],
      ["duomo", "Bilety wstępu", "Duomo z tarasami, winda", 26, "Schodami około 22 €."],
      ["brera", "Bilety wstępu", "Pinacoteca di Brera", 25, "Cena od 2027 roku."],
      ["scala", "Bilety wstępu", "Muzeum La Scali", 12, "Cena z 2026 roku."],
      ["masuelli", "Jedzenie", "Obiad z risotto", 25, "Szacunek. Samo risotto kosztuje około 15 €."],
      ["aperitivo", "Jedzenie", "Aperitivo przy łuku", 15, "Szacunek."],
      ["panzerotto", "Jedzenie", "Panzerotto z napojem", 6, "Szacunek."],
      ["navigli", "Jedzenie", "Kolacja nad kanałem", 25, "Szacunek."],
      ["sniadania", "Jedzenie", "Śniadania i kawa, 2 dni", 10, "Szacunek, około 5 € dziennie."] ], dni: [
    { dzien: "Dzień pierwszy", tytul: "Centrum", wstep: "Klasyka na piechotę, od katedry po park.", kroki: [
      { od: "9:00", do: "11:00", dalej: "Pasaż zaczyna się przy placu, 3 min pieszo.", tytul: "Duomo", opis: "Katedra i tarasy, zanim zrobi się tłoczno.", id: "duomo" },
      { od: "11:05", do: "11:50", dalej: "Komunikacją miejską około 30 min.", tytul: "Galleria i La Scala", opis: "Przejdź pasażem na plac przed operą.", id: "galleria" },
      { od: "12:30", do: "13:45", dalej: "Komunikacją miejską około 40 min.", kiedy: "Obiad", tytul: "Risotto alla milanese", opis: "Obiad od środy do niedzieli, 12:30–14:30. W poniedziałek i wtorek wybierz inny lokal.", danie: "Risotto alla milanese" },
      { od: "14:30", do: "16:15", dalej: "Około 15 min pieszo.", tytul: "Pinacoteca di Brera", opis: "Zarezerwuj wejście na 14:30. W poniedziałek zamknięte.", id: "brera" },
      { od: "16:30", do: "17:15", dalej: "Przez Parco Sempione, około 15 min pieszo.", tytul: "Castello Sforzesco", opis: "Dziedzińce zamku są bezpłatne.", id: "castello" },
      { od: "17:30", kiedy: "Aperitivo", tytul: "Arco della Pace", opis: "Drink z przekąskami przy łuku.", id: "sempione" } ] },
    { dzien: "Dzień drugi", tytul: "Opera i kanały", wstep: "Rano La Scala, wieczorem woda.", kroki: [
      { od: "9:30", do: "10:15", dalej: "Metrem i pieszo około 25 min.", tytul: "Muzeum La Scali", opis: "Kostiumy, instrumenty i widok na widownię z lóż, jeśli nie trwa próba.", id: "scala", bilet: true },
      { od: "10:40", do: "11:10", dalej: "Metrem i pieszo około 20 min.", tytul: "Sant’Ambrogio", opis: "Od poniedziałku do soboty zwiedzanie od 10 do 12 i od 14:30 do 18.", id: "ambrogio" },
      { od: "11:30", do: "12:15", dalej: "Metrem i pieszo około 25 min.", kiedy: "Obiad", tytul: "Panzerotto", opis: "Coś szybkiego do ręki, przy Duomo. W niedzielę zamknięte.", danie: "Panzerotto" },
      { od: "12:45", do: "15:45", dalej: "Metro M2 z Garibaldi FS do Porta Genova, z dojściem około 30 min.", tytul: "Porta Nuova", opis: "Bosco Verticale i dzielnica Isola.", id: "portanuova" },
      { od: "16:15", kiedy: "Wieczór", tytul: "Navigli", opis: "Kanały o zachodzie słońca.", id: "navigli" } ] } ] }
];

const DZIELNICE = [
  { nazwa: "Brera", dla: "na pierwszy raz", opis: "Brukowane uliczki, galerie i historyczne kawiarnie. Blisko do wszystkiego, ale ceny są wysokie." },
  { nazwa: "Navigli", dla: "na wieczór", opis: "Kanały, bary i restauracje jedna przy drugiej. Głośno do późna." },
  { nazwa: "Isola", dla: "na kolację", opis: "Dawna dzielnica robotnicza u stóp wieżowców. Małe lokale i kreatywne bary." },
  { nazwa: "Porta Venezia", dla: "na różnorodność", opis: "Wielokulturowa okolica z secesyjnymi kamienicami i ogrodami Indro Montanelli." },
  { nazwa: "Paolo Sarpi", dla: "na przekąskę", opis: "Mediolańskie Chinatown. Deptak pełen barów z pierożkami i sklepów." },
  { nazwa: "CityLife", dla: "na architekturę", opis: "Trzy wieżowce, park i trasa sztuki w plenerze na dawnych terenach targowych. Metro M5 Tre Torri." }
];

// zdjecie: plik w img/jedzenie, autor i licencja muszą zostać przy zdjęciu (Wikimedia Commons)
const JEDZENIE = [
  { nazwa: "Risotto alla milanese", opis: "Kremowe risotto zabarwione szafranem na złoto. Obowiązkowe na początek.",
    lokal: "Trattoria Masuelli San Marco", adres: "Viale Umbria 80", kiedy: "Kolacja od wtorku do soboty, obiad od środy do niedzieli. W poniedziałek zamknięte.",
    zdjecie: "risotto.jpg", autor: "Vaselineeeeeeee", licencja: "CC BY-SA 4.0", plik: "Cotoletta_alla_milanese_in_milano.jpg" },
  { nazwa: "Ossobuco", opis: "Duszona goleń cielęca z kością szpikową, podawana z szafranowym risotto.",
    lokal: "Antica Trattoria della Pesa", adres: "Viale Pasubio 10", kiedy: "Otwarta od 1880 roku. Od poniedziałku do soboty, warto zarezerwować stolik.",
    zdjecie: "ossobuco.jpg", autor: "pier", licencja: "CC BY-SA 4.0", plik: "Ossobuco_con_risotto_alla_milanese.jpg" },
  { nazwa: "Cotoletta alla milanese", opis: "Kotlet cielęcy z kością, smażony na klarowanym maśle. Wzmianka o nim pochodzi już z 1148 roku.",
    lokal: "Trattoria Milanese", adres: "Via Santa Marta 11", kiedy: "Działa od 1933 roku. Od poniedziałku do soboty, warto zarezerwować stolik.",
    zdjecie: "cotoletta.jpg", autor: "Vaselineeeeeeee", licencja: "CC BY-SA 4.0", plik: "Cotoletta_alla_milanese_in_milano.jpg" },
  { nazwa: "Mondeghili", opis: "Mediolańskie klopsiki z wołowiny, chleba i jajek. Dobre na przystawkę.",
    lokal: "Osteria del Treno", adres: "Via San Gregorio 46", kiedy: "Blisko dworca Centrale. W tygodniu obiad i kolacja, w weekend tylko kolacja.",
    zdjecie: "mondeghili.jpg", autor: "SWT666", licencja: "CC BY-SA 4.0", plik: "Mondeghili_traditional_shape.jpg" },
  { nazwa: "Cassœula", opis: "Sycący gulasz z wieprzowiny i kapusty. Danie na zimę.",
    lokal: "Al Matarel", adres: "Via Laura Solera Mantegazza", kiedy: "Boczna uliczka przy Corso Garibaldi. We wtorek zamknięte, w środę tylko kolacja.",
    zdjecie: "cassoeula.jpg", autor: "Remulazz", licencja: "CC BY-SA 4.0", plik: "Cassoeula.jpg" },
  { nazwa: "Panzerotto", opis: "Smażony pierożek z mozzarellą i pomidorami, najlepszy na szybki obiad przy Duomo. Kosztuje około 3\u00a0€.",
    lokal: "Luini", adres: "Via Santa Radegonda 16", kiedy: "Od poniedziałku do soboty, 10–20.",
    zdjecie: "panzerotto.jpg", autor: "matthewreid", licencja: "CC BY 2.0", plik: "Panzerotti-01.jpg" },
  { nazwa: "Michetta", opis: "Pusta w środku bułka w kształcie róży, idealna na kanapkę.",
    lokal: "Panificio Davide Longoni", adres: "Mercato Centrale, Via G. B. Sammartini 2", kiedy: "W hali targowej przy dworcu Centrale.",
    zdjecie: "michetta.jpg", autor: "Yorick39", licencja: "CC BY-SA 3.0", plik: "Micchetta_(Milano).jpg" },
  { nazwa: "Panettone", opis: "Wysoka bożonarodzeniowa babka, która narodziła się w Mediolanie.",
    lokal: "Pasticceria Cucchi", adres: "Corso Genova 1", kiedy: "Cukiernia z 1936 roku. Panettone piecze przez cały rok.",
    zdjecie: "panettone.jpg", autor: "Nicola", licencja: "CC BY 2.0", plik: "Panettone_-_Nicolettone_2017_-_IMG_7092_(31752504105).jpg" },
  { miasto: "Bergamo", nazwa: "Casoncelli", opis: "Pierożki z mięsnym farszem, polane masłem z szałwią i boczkiem. Najważniejsze danie Bergamo.",
    lokal: "Trattoria D’Ambrosio da Giuliana", adres: "Via Broseta 58", kiedy: "Od poniedziałku do piątku obiad i kolacja, w sobotę tylko kolacja, w niedzielę zamknięte. Płatność gotówką.",
    zdjecie: "casoncelli.jpg", autor: "Sciking", licencja: "CC BY-SA 4.0", plik: "Casonsei.jpg" },
  { miasto: "Bergamo", nazwa: "Polenta e formaggio", opis: "Gorąca polenta z roztopionym serem Taleggio. Spróbuj też wersji taragna, ciemniejszej, z mąką gryczaną.",
    lokal: "Antica Trattoria La Colombina", adres: "Via Borgo Canale 12", kiedy: "Obiad i kolacja od wtorku do niedzieli, w poniedziałek zamknięte. Zarezerwuj kilka dni wcześniej.",
    zdjecie: "polenta.jpg", autor: "philip.mallis", licencja: "CC BY-SA 2.0", plik: "Polenta_with_melted_taleggio,_Bergamo.jpg" },
  { miasto: "Bergamo", nazwa: "Formai de Mut", opis: "Górski ser z doliny Brembana. Zamów deskę miejscowych serów i salami do kieliszka wina.",
    lokal: "Vineria Cozzi", adres: "Via Bartolomeo Colleoni 22", kiedy: "Winiarnia w Górnym Mieście. Obiad i kolacja, w środę zamknięte.",
    zdjecie: "formai.jpg", autor: "MOs810", licencja: "CC BY-SA 3.0", plik: "Formai_de_mut.jpg" },
  { miasto: "Bergamo", nazwa: "Gelato stracciatella", opis: "Śmietankowe lody z kawałkami czekolady. Wymyślił je w 1961 roku Enrico Panattoni, właśnie w tym lokalu.",
    lokal: "La Marianna", adres: "Largo Colle Aperto 4", kiedy: "Przy bramie Sant’Alessandro. Otwarta codziennie od rana.",
    zdjecie: "stracciatella.jpg", autor: "BeaC", licencja: "CC BY-SA 4.0", plik: "Cono_LaStracciatellailgelatodiBergamo.jpg" },
  { miasto: "Bergamo", nazwa: "Polenta e osei", opis: "Biszkopt z kremem w żółtym marcepanie, który udaje polentę, z ptaszkami na wierzchu.",
    lokal: "Pasticceria Cavour 1880", adres: "Via Gombito 7", kiedy: "Od czwartku do wtorku, 7:30–19. W środę zamknięte.",
    zdjecie: "osei.jpg", autor: "Mike Rosenberg", licencja: "CC BY 2.0", plik: "Polenta_e_osei_(dolce).jpg" },
  { miasto: "Bergamo", nazwa: "Torta Donizetti", opis: "Maślana babka z kandyzowanym ananasem i morelą. Powstała w 1948 roku na cześć kompozytora z Bergamo.",
    lokal: "Balzer", adres: "Via Portici Sentierone 41", kiedy: "W Dolnym Mieście, naprzeciw teatru Donizettiego. Otwarty codziennie od rana do wieczora.",
    zdjecie: "torta-donizetti.svg", autor: "", licencja: "", plik: "" }
];

// szer/dl i promien: jak w MIEJSCA (bez promienia przyjmujemy 1500 m od centrum)
// podpis: po której stronie kropki stoi nazwa: "l" (lewa) albo "p" (prawa)
const OKOLICA = [
  { id: "como", nazwa: "Como", szer: 45.810, dl: 9.084, podpis: "l", czas: "około 40 min",
    dojazd: [["Pociąg", "RE80 z Milano Centrale do Como San Giovanni, około 40 min, od 5,20 €. Z Porta Garibaldi jedzie też S11."], ["Pociąg", "Z Milano Cadorna do Como Lago, tuż przy jeziorze, około godziny, od 5,40 €."], ["Prom", "Z Como do Bellagio około 2 godzin i 12 €, szybkim statkiem 45–60 min i 17 €."], ["Kolejka", "Do Brunate z Piazza De Gasperi, 7 min. Zamknięta od 11 stycznia do 28 lutego 2027."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Pociąg", "RE80 z Milano Centrale do Como San Giovanni, około 40 min, od 5,20 €."], ["Razem", "Około 2 godzin w jedną stronę, zależnie od przesiadki."]], czasZBergamo: "około 2 godzin",
    opis: "Najprostsza droga nad słynne jezioro. Pasiasta marmurowa katedra, promenada i kolejka linowo-terenowa do Brunate, która w siedem minut wjeżdża na punkt widokowy.",
    rada: "Do Brunate wjedź pod wieczór, kiedy nad jeziorem zapalają się światła." },
  { id: "varenna", nazwa: "Varenna", szer: 46.010, dl: 9.284, podpis: "p", czas: "nieco ponad godzinę",
    dojazd: [["Pociąg", "Z Milano Centrale do stacji Varenna-Esino, około 64 min bez przesiadki. Prawie co godzinę, od 6:20 do 21:20."], ["Prom", "Do Bellagio około 15 min, 5,50 € w jedną stronę. Zimą pływa 17–18 razy dziennie."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Pociąg", "Z Milano Centrale do Varenna-Esino, około 64 min. Ostatni odjeżdża o 21:20."], ["Razem", "Około 2,5 godziny w jedną stronę. Samochodem z Bergamo to nieco ponad godzina."], ["Uwaga", "Krótsza linia przez Lecco nie działa między Bergamo a Ponte San Pietro. Otwarcie zapowiedziano na grudzień 2027."]], czasZBergamo: "około 2,5 godziny",
    opis: "Kolorowa wioska na wschodnim brzegu jeziora Como, ze stromymi uliczkami i ogrodami Villa Monastero.",
    rada: "Popłyń promem do Bellagio, a zobaczysz dwa miejsca w jeden dzień.",
    bilet: { stan: "opcja", opis: "Villa Monastero, 15 €. Zimą dom i ogród są otwarte od czwartku do poniedziałku.", linki: [["Kup bilet do Villa Monastero", "https://www.coopculture.it/en/products/villa-monastero-ticket/"]] } },
  { id: "bergamo", nazwa: "Bergamo", szer: 45.704, dl: 9.662, podpis: "p", czas: "około 50 min",
    dojazd: [["Pociąg", "RE2 z Milano Centrale do stacji Bergamo, około 50 min, około 6–7 €. Odjazdy co godzinę, ostatnie o 22:04 i 0:04."], ["Autobus", "Spod stacji linia 1 jedzie do Górnego Miasta, przystanek Colle Aperto."], ["Kolejka", "Linią 1a dojedziesz do dolnej stacji kolejki, a nią na górę. Bilet za 1,70 € jest ważny 75 min w autobusie i kolejce."]],
    zBergamo: [["Autobus", "Spod dworca linia 1 jedzie do Górnego Miasta, przystanek Colle Aperto."], ["Kolejka", "Linią 1a dojedziesz do dolnej stacji kolejki, a nią na górę. Bilet za 1,70 € jest ważny 75 min w autobusie i kolejce."]], czasZBergamo: "jesteś na miejscu",
    opis: "Górne Miasto, Città Alta, otoczone weneckimi murami z listy UNESCO. Piazza Vecchia, kaplica Colleoni i bazylika Santa Maria Maggiore.",
    rada: "Na obiad zamów casoncelli, miejscowe pierożki." },
  { id: "monza", nazwa: "Monza", szer: 45.584, dl: 9.274, podpis: "p", czas: "około 15 min",
    dojazd: [["Pociąg", "S8 lub S11 z Milano Porta Garibaldi do stacji Monza, około 15 min."], ["Autobus", "Spod stacji linia z221 w stronę Reggia di Monza, wejście od viale Brianza. Do willi i parku dojeżdża też z208."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Lambrate, tam przesiadka na S9 do stacji Monza."], ["Razem", "Około 1 godziny i 20 minut w jedną stronę."], ["Autobus", "Spod stacji Monza linia z221 w stronę Reggia di Monza."]], czasZBergamo: "około 1 h 20 min",
    opis: "Willa królewska, ogromny park i tor Formuły 1. Najbliższa wycieczka, dobra na pół dnia.",
    rada: "Podczas wrześniowego Grand Prix Włoch omijaj, jeśli nie jedziesz na wyścig.",
    bilet: { stan: "warto", opis: "Willa królewska, 15 €. Czynna od środy do niedzieli.", linki: [["Zarezerwuj bilet", "https://reggiadimonza.midaticket.it/Event/880/Dates"]] } },
  { id: "pavia", nazwa: "Pawia", szer: 45.186, dl: 9.158, podpis: "p", czas: "S13 co pół godziny",
    dojazd: [["Pociąg", "S13 z Porta Garibaldi, Repubblica, Porta Venezia lub Rogoredo do stacji Pavia, co pół godziny."], ["Pociąg", "Do klasztoru wysiądź stację wcześniej, Certosa di Pavia, i idź 10–20 min pieszo."], ["Autobus", "Do klasztoru jedzie też autobus Autoguidovie sprzed metra M2 Famagosta."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Metro", "M3 (żółta) z Centrale do Repubblica."], ["Pociąg", "S13 z Repubblica do Certosa di Pavia (klasztor) albo dalej do stacji Pavia, co pół godziny."]], czasZBergamo: "z dwiema przesiadkami",
    opis: "Miasto uniwersyteckie nad Ticino z krytym mostem. Po drodze stoi Certosa di Pavia, jeden z najpiękniejszych klasztorów Lombardii.",
    rada: "Zacznij od klasztoru, a do miasta dojedź kolejnym pociągiem.",
    bilet: { stan: "wymagana", opis: "Certosa di Pavia, 10 €. Od wtorku do niedzieli, 10–16.", linki: [["Zarezerwuj bilet", "https://portale.museiitaliani.it/b2c/buyTicketless/e6c29691-a5af-4087-8276-61ef4049875c"]] } },
  { id: "stresa", nazwa: "Stresa", szer: 45.883, dl: 8.534, podpis: "p", czas: "60–70 min",
    dojazd: [["Pociąg", "RE4 z Milano Centrale do stacji Stresa, 60–70 min."], ["Pieszo", "Ze stacji do przystani przy Piazza Marconi około 10 min w dół."], ["Prom", "Na Isola Bella 5–10 min i 4 €, na Isola dei Pescatori 4,50 €. Zimą siedem rejsów dziennie, pierwszy o 8:30."], ["Uwaga", "Zimą pałac na Isola Bella jest zamknięty, a na Isola Madre promy nie pływają do 20 marca 2027."]],
    zBergamo: [["Pociąg", "RE2 z Bergamo do Milano Centrale, około 50 min, mniej więcej co godzinę, około 6–7 €."], ["Pociąg", "RE4 z Milano Centrale do stacji Stresa, 60–70 min."], ["Razem", "Około 2 godzin i 15 minut w jedną stronę, zależnie od przesiadki."], ["Prom", "Z przystani przy Piazza Marconi, 10 min od stacji, na Isola Bella za 4 €."]], czasZBergamo: "około 2 h 15 min",
    opis: "Elegancki kurort nad Lago Maggiore i przystań na Wyspy Boromejskie. Isola Bella ma barokowy pałac i ogrody opadające tarasami do wody.",
    rada: "Przed wyjazdem sprawdź rozkład. Z powodu prac na torach część pociągów bywa zastępowana autobusami.",
    bilet: { stan: "warto", opis: "Pałac i ogrody na Isola Bella, w 2026 roku 27 €. Sezon zaczyna się w marcu.", linki: [["Kup bilet na wyspy", "https://terreborromeo.it/en/ticket"]] } }
];

// Miejsca na zdjęcia, klucz to id z MIEJSCA albo OKOLICA: [gdzie stanąć, co w kadrze, kiedy jest światło, czego szukać w Mapach Google]
const FOTO = {
  duomo: [["Przy pomniku konnym na placu", "Cała fasada na wprost, z daleka i bez zadzierania telefonu.", "Późne popołudnie, zimą od około 15:30. Pusty plac jest przed 8 rano.", "Monumento a Vittorio Emanuele II, Milano"], ["Na tarasach, między iglicami", "Ustaw się w osi łuków, żeby tworzyły tunel.", "Rano, zaraz po otwarciu.", "Terrazze del Duomo, Milano"]],
  wieczerza: [["Via Caradosso, za kościołem", "Okrągła część kościoła z kopułą przypisywana Bramantemu.", "Przed południem.", "Via Caradosso, Milano"]],
  galleria: [["Środek pasażu, pod kopułą", "Połóż telefon ekranem do góry i zrób zdjęcie przednią kamerą, kopuła wyjdzie równo.", "Około 8 rano bez tłumu, przed południem z najlepszym światłem.", "Ottagono Galleria Vittorio Emanuele II, Milano"]],
  scala: [["Piazza della Scala", "Pomnik Leonarda na pierwszym planie, za nim teatr.", "O zmierzchu, gdy zapalają się latarnie.", "Piazza della Scala, Milano"]],
  brera: [["Dziedziniec pinakoteki", "Napoleon w środku i dwa piętra arkad dookoła.", "W dzień, najlepiej przy lekkich chmurach.", "Cortile di Brera, Milano"], ["Via Madonnina", "Wąska, zakręcająca uliczka z kolorowymi domami.", "Późne popołudnie.", "Via Madonnina, Milano"]],
  castello: [["Fontanna na Piazza Castello", "Woda na pierwszym planie, wieża zegarowa na wprost.", "Od rana do wczesnego popołudnia.", "Fontana di Piazza Castello, Milano"]],
  sempione: [["Aleja przed Arco della Pace", "Stań na środku, żeby łuk wypadł w osi parku.", "Tuż po zachodzie słońca, gdy niebo jest jeszcze niebieskie.", "Arco della Pace, Milano"]],
  ambrogio: [["Wejście na dziedziniec", "Fasada i dwie wieże w ramie z ceglanych arkad.", "Po południu.", "Basilica di Sant'Ambrogio, Milano"]],
  navigli: [["Mostek przy Vicolo dei Lavandai", "Kanał w głąb i odbicia domów w wodzie.", "Od godziny przed zachodem słońca do zmroku, zimą od około 17.", "Vicolo dei Lavandai, Milano"]],
  portanuova: [["Park Biblioteca degli Alberi", "Obie zielone wieże od dołu, z kawałkiem parku.", "Późny ranek, przy niebieskim niebie.", "Biblioteca degli Alberi, Milano"], ["Piazza Gae Aulenti", "Wieżowce odbite w wodzie.", "Po zachodzie, gdy świecą się okna.", "Piazza Gae Aulenti, Milano"]],
  como: [["Falochron z rzeźbą Life Electric", "Miasto, jezioro i wzgórze Brunate za plecami.", "Po południu, gdy słońce oświetla wzgórze.", "Life Electric, Como"], ["Punkt widokowy w Brunate", "Como i jezioro z góry.", "Przed zachodem słońca.", "Belvedere Brunate, Como"]],
  varenna: [["Passeggiata degli Innamorati", "Kolorowe domy nad samą wodą.", "Po południu, brzeg jest zwrócony na zachód.", "Passeggiata degli Innamorati, Varenna"]],
  bergamo: [["Porta San Giacomo", "Biała brama i mury, a w dole całe Dolne Miasto.", "Tuż przed zachodem słońca, potem światła miasta.", "Porta San Giacomo, Bergamo"], ["Piazza Vecchia, pod ratuszem", "Kaplica Colleoni w ramie z łuków. W samej kaplicy nie wolno robić zdjęć.", "Rano, zanim plac się zapełni.", "Palazzo della Ragione, Bergamo"]],
  monza: [["Na wprost głównego dziedzińca willi", "Symetryczna fasada z oboma skrzydłami.", "Po południu.", "Villa Reale di Monza"]],
  pavia: [["Brzeg Ticino w Borgo Ticino", "Kryty most, a za nim kopuła katedry.", "W środku dnia, słońce jest za plecami.", "Borgo Ticino, Pavia"], ["Dziedziniec przed Certosą", "Marmurowa fasada klasztoru na wprost.", "Po południu, ale przed zamknięciem o 16.", "Certosa di Pavia"]],
  stresa: [["Promenada nad jeziorem", "Isola Bella na tle gór.", "Po południu.", "Lungolago di Stresa"]]
};

// Praktyczne informacje dla osób z noclegiem w Bergamo (widoczne po wybraniu startu z Bergamo)
const BAZA_BERGAMO = [
  ["Rano", "Pierwszy pociąg do Milano Centrale odjeżdża o 5:00."],
  ["Powrót", "Z Milano Centrale co godzinę, cztery minuty po pełnej. Ostatnie odjazdy o 22:04 i 0:04."],
  ["Uwaga", "Od 2 do 6 stycznia 2027 między Bergamo a Verdello zamiast pociągu jedzie autobus, więc dolicz czas."],
  ["Uwaga", "Od 19 stycznia do 28 lutego 2027 w nocy (od wtorku do soboty) kurs o 0:04 zastępuje autobus, w Bergamo o 1:40."],
  ["Lotnisko", "Z Orio al Serio do centrum Bergamo jedzie autobus linii 1, około 20 min, co 20 min, bilet 3 €."],
  ["Bilet", "Io viaggio ovunque in Lombardia za 18 € na dzień obejmuje pociągi regionalne i komunikację miejską w całej Lombardii. Opłaca się przy dalszych wycieczkach, na przykład do Varenny. Stresa leży w innym regionie."]
];

const LOTNISKA = [
  { nazwa: "Linate", min: 12, jak: "metrem M4 do San Babila", cena: "zwykły bilet miejski, 2,20 €" },
  { nazwa: "Malpensa", min: 37, jak: "pociągiem Malpensa Express do Cadorna, 52 min do Centrale", cena: "15 € w jedną stronę" },
  { nazwa: "Bergamo (Orio al Serio)", min: 50, jak: "autobusem do Milano Centrale, w korkach dłużej", cena: "około 5–10 €" }
];

const ROZMOWKI = [
  ["Dzień dobry", "Buongiorno", "błondżorno"],
  ["Dziękuję", "Grazie", "gracje"],
  ["Poproszę rachunek", "Il conto, per favore", "il konto, per fawore"],
  ["Stolik dla dwojga", "Un tavolo per due", "un tawolo per due"],
  ["Gdzie jest metro?", "Dov’è la metro?", "dowe la metro"],
  ["Ile to kosztuje?", "Quanto costa?", "kłanto kosta"]
];

// Lista przed wyjazdem, ułożona pod plan „Trzy dni z Bergamo”. „id” zapisuje się w telefonie, więc go nie zmieniaj.
const PRZED = [
  { kiedy: "Jak najszybciej", rzeczy: [
    { id: "ekuz", co: "Karty EKUZ", opis: "Po jednej dla każdej osoby, bezpłatnie z NFZ.", linki: [["Jak złożyć wniosek", "https://www.nfz.gov.pl/dla-pacjenta/nasze-zdrowie-w-ue/leczenie-w-krajach-unii-europejskiej-i-efta/wypoczynek-w-panstwach-czlonkowskich-ueefta-ekuz/"]] },
    { id: "dokumenty", co: "Dowód osobisty lub paszport", opis: "Sprawdź datę ważności. mObywatel za granicą nie wystarczy." } ] },
  { kiedy: "Tydzień lub dwa wcześniej", rzeczy: [
    { id: "duomo", co: "Bilety na tarasy Duomo", opis: "Na niedzielę rano, około 9:15.", linki: [["Oficjalna kasa", "https://ticket.duomomilano.it/"]] },
    { id: "masuelli", co: "Stolik w Trattorii Masuelli", opis: "Niedziela, 12:30.", linki: [["Rezerwacja", "https://masuellitrattoria.com/"], ["Zadzwoń", "tel:+393701341450"]] },
    { id: "giuliana", co: "Stolik w D’Ambrosio da Giuliana", opis: "Poniedziałek, 19:30. Weź gotówkę.", linki: [["Zadzwoń", "tel:+39035402926"]] },
    { id: "colombina", co: "Stolik w La Colombinie", opis: "Wtorek, 12:45.", linki: [["Zadzwoń", "tel:+39035261402"]] } ] },
  { kiedy: "Dzień wcześniej", rzeczy: [
    { id: "strajki", co: "Strajki i rozkład pociągów", opis: "Strajki kolei zdarzają się często i są zapowiadane.", linki: [["Lista strajków", "https://www.mit.gov.it/calendario-scioperi"], ["Trenord", "https://www.trenord.it/en/"]] },
    { id: "pociag", co: "Bilet na pociągi i metro", opis: "Io viaggio ovunque in Lombardia na 3 dni, 35,50 € od osoby. Kupisz w aplikacji Trenord, wybierając dzień startu." },
    { id: "gotowka", co: "Trochę gotówki", opis: "Na kolację w Bergamo i drobne zakupy na targu." },
    { id: "offline", co: "Przewodnik zapisany w telefonie", opis: "Otwórz go raz w domu, najlepiej z ikony na ekranie." } ] }
];
