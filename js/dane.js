// ─────────────────────────────────────────────────────────────
//  TREŚĆ PRZEWODNIKA
//  Chcesz coś dodać lub poprawić? Zmień tylko ten plik.
//  Skopiuj istniejący wpis w nawiasach { ... }, i podmień tekst.
// ─────────────────────────────────────────────────────────────

// id: krótka, niepowtarzalna nazwa. Nie zmieniaj jej później, bo po niej zapamiętujemy „Zwiedzone”.
// rodzaj: "zabytki" | "sztuka" | "spacery"
// szer/dl: współrzędne geograficzne (w Mapach Google kliknij miejsce prawym przyciskiem)
// promien: z ilu metrów strona ma zapytać, czy odhaczyć miejsce
const MIEJSCA = [
  { id: "duomo", nazwa: "Duomo", szer: 45.4642, dl: 9.1914, promien: 130, rodzaj: "zabytki", metro: "M1, M3 Duomo",
    opis: "Katedra, od której wszystko się tu zaczyna. Budowę rozpoczęto w 1386 roku i prowadzono przez niemal pięć stuleci. Najwyższa iglica ze złotą Madonniną sięga 108,5 m.",
    rada: "Wejdź na tarasy. Spaceruje się po dachu między iglicami, a przy dobrej pogodzie widać Alpy. Zwykle czynne 9–19, ostatnie bilety około 18.",
    www: "https://www.duomomilano.it" },
  { id: "wieczerza", nazwa: "Ostatnia Wieczerza", szer: 45.4658, dl: 9.1711, promien: 90, rodzaj: "sztuka", metro: "M1 Conciliazione, M1 i M2 Cadorna",
    opis: "Malowidło Leonarda da Vinci w dawnym refektarzu klasztoru Santa Maria delle Grazie. Wchodzi się w małych grupach, najwyżej 40 osób, na 15 minut.",
    rada: "Rezerwacja jest obowiązkowa dla każdego, także dla niemowląt. Bądź 30 minut przed czasem. W poniedziałki zamknięte.",
    www: "https://cenacolovinciano.org/en/info/", pilne: true },
  { id: "galleria", nazwa: "Galleria Vittorio Emanuele II", szer: 45.4656, dl: 9.1900, promien: 90, rodzaj: "zabytki", metro: "M1, M3 Duomo",
    opis: "XIX-wieczny pasaż pod szklanym dachem, łączący plac katedralny z placem przed La Scalą. Wejście jest bezpłatne.",
    rada: "Przyjdź rano, zanim zrobi się tłoczno, i spójrz w górę pod centralną kopułą." },
  { id: "scala", nazwa: "Teatro alla Scala", szer: 45.4675, dl: 9.1892, promien: 70, rodzaj: "sztuka", metro: "M1, M3 Duomo",
    opis: "Jedna z najsłynniejszych oper świata, otwarta w 1778 roku. Skromna fasada kryje złoto-czerwoną widownię.",
    rada: "Nie masz biletu na spektakl? Przy teatrze działa muzeum. Godziny sprawdź na stronie opery.",
    www: "https://www.teatroallascala.org" },
  { id: "brera", nazwa: "Pinacoteca di Brera", szer: 45.4719, dl: 9.1881, promien: 90, rodzaj: "sztuka", metro: "M2 Lanza, M3 Montenapoleone",
    opis: "Najważniejsza galeria malarstwa w mieście: Mantegna, Rafael, Caravaggio i „Pocałunek” Hayeza.",
    rada: "Czynna od wtorku do niedzieli, 8:30–19:15, ostatnie wejście o 18. Potrzebna rezerwacja, a spóźnienie powyżej 15 minut oznacza utratę wejścia.",
    www: "https://pinacotecabrera.org/en/visit/hours/", pilne: true },
  { id: "castello", nazwa: "Castello Sforzesco", szer: 45.4700, dl: 9.1786, promien: 170, rodzaj: "zabytki", metro: "M1 Cairoli, M2 Lanza",
    opis: "Zamek Sforzów z rozległymi dziedzińcami. W środku czeka Pietà Rondanini, ostatnia, niedokończona rzeźba Michała Anioła.",
    rada: "Dziedzińce są bezpłatne i otwarte codziennie od rana. Muzea od wtorku do niedzieli, 10–17:30.",
    www: "https://www.milanocastello.it" },
  { id: "sempione", nazwa: "Parco Sempione i Arco della Pace", szer: 45.4740, dl: 9.1750, promien: 330, rodzaj: "spacery", metro: "M1 Cairoli, M2 Lanza",
    opis: "Park zaczyna się tuż za zamkiem. Na jego drugim końcu stoi Łuk Pokoju, przed którym wieczorem spotyka się pół miasta.",
    rada: "Połącz park z zamkiem w jeden spacer i zakończ go aperitivo przy łuku." },
  { id: "ambrogio", nazwa: "Sant’Ambrogio", szer: 45.4624, dl: 9.1758, promien: 100, rodzaj: "zabytki", metro: "M2, M4 Sant’Ambrogio",
    opis: "Romańska bazylika patrona miasta, założona w IV wieku. Ma ceglany dziedziniec z arkadami i dużo spokojniejszą atmosferę niż Duomo.",
    rada: "To czynny kościół, więc zwiedzaj poza godzinami mszy i zakryj ramiona." },
  { id: "navigli", nazwa: "Navigli", szer: 45.4518, dl: 9.1755, promien: 350, rodzaj: "spacery", metro: "M2 Porta Genova",
    opis: "Dwa kanały, stare kamienice i mosty. Najładniej jest tu przed zachodem słońca, kiedy zapełniają się stoliki nad wodą.",
    rada: "Zwykle w ostatnią niedzielę miesiąca wzdłuż Naviglio Grande rozstawia się wielki targ antyków." },
  { id: "portanuova", nazwa: "Porta Nuova i Bosco Verticale", szer: 45.4850, dl: 9.1903, promien: 230, rodzaj: "spacery", metro: "M2, M5 Garibaldi FS, M5 Isola",
    opis: "Nowy Mediolan: wieżowce wokół placu Gae Aulenti i dwie wieże mieszkalne porośnięte drzewami.",
    rada: "Najlepszy widok na zielone wieże jest z parku Biblioteca degli Alberi." }
];

const PLAN = [
  { dzien: "Dzień pierwszy", tytul: "Klasyczne centrum", kroki: [
    ["Rano", "Duomo i tarasy, zanim zrobi się tłoczno"],
    ["Przed południem", "Galleria Vittorio Emanuele II i plac La Scali"],
    ["Obiad", "Risotto alla milanese w okolicach Brery"],
    ["Po południu", "Pinacoteca di Brera, z rezerwacją"],
    ["Wieczór", "Zamek, Parco Sempione i aperitivo przy Arco della Pace"] ] },
  { dzien: "Dzień drugi", tytul: "Leonardo, kanały i nowe miasto", kroki: [
    ["Rano", "Ostatnia Wieczerza, o godzinie z rezerwacji"],
    ["Przed południem", "Bazylika Sant’Ambrogio, kilkanaście minut spacerem"],
    ["Obiad", "Coś szybkiego: panzerotto albo michetta"],
    ["Po południu", "Porta Nuova, Bosco Verticale i dzielnica Isola"],
    ["Wieczór", "Navigli o zachodzie słońca"] ] }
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
    zdjecie: "panettone.jpg", autor: "Nicola", licencja: "CC BY 2.0", plik: "Panettone_-_Nicolettone_2017_-_IMG_7092_(31752504105).jpg" }
];

// szer/dl i promien: jak w MIEJSCA (bez promienia przyjmujemy 1500 m od centrum)
// podpis: po której stronie kropki stoi nazwa: "l" (lewa) albo "p" (prawa)
const OKOLICA = [
  { id: "como", nazwa: "Como", szer: 45.810, dl: 9.084, podpis: "l", czas: "około 40 min", skad: "z Milano Centrale do Como San Giovanni, albo około godziny z Cadorna do Como Lago, tuż przy jeziorze",
    opis: "Najprostsza droga nad słynne jezioro. Pasiasta marmurowa katedra, promenada i kolejka linowo-terenowa do Brunate, która w siedem minut wjeżdża na punkt widokowy.",
    rada: "Kolejka bywa zamykana na przegląd, zwykle w chłodnych miesiącach." },
  { id: "varenna", nazwa: "Varenna", szer: 46.010, dl: 9.284, podpis: "p", czas: "nieco ponad godzinę", skad: "z Milano Centrale, mniej więcej co godzinę",
    opis: "Kolorowa wioska na wschodnim brzegu jeziora Como, ze stromymi uliczkami i ogrodami Villa Monastero.",
    rada: "Prom do Bellagio płynie stąd około 15 minut, więc zobaczysz dwa miejsca w jeden dzień." },
  { id: "bergamo", nazwa: "Bergamo", szer: 45.704, dl: 9.662, podpis: "p", czas: "około 50 min", skad: "z Milano Centrale lub Porta Garibaldi",
    opis: "Górne Miasto, Città Alta, otoczone weneckimi murami z listy UNESCO. Piazza Vecchia, kaplica Colleoni i bazylika Santa Maria Maggiore.",
    rada: "Ze stacji na górę jedzie autobus nr 1. Na obiad zamów casoncelli, miejscowe pierożki." },
  { id: "monza", nazwa: "Monza", szer: 45.584, dl: 9.274, podpis: "p", czas: "około 15 min", skad: "z Milano Centrale lub Porta Garibaldi",
    opis: "Willa królewska, ogromny park i tor Formuły 1. Najbliższa wycieczka, dobra na pół dnia.",
    rada: "Podczas wrześniowego Grand Prix Włoch omijaj, jeśli nie jedziesz na wyścig." },
  { id: "pavia", nazwa: "Pawia", szer: 45.186, dl: 9.158, podpis: "p", czas: "S13 co pół godziny", skad: "między innymi z Milano Porta Garibaldi",
    opis: "Miasto uniwersyteckie nad Ticino z krytym mostem. Po drodze stoi Certosa di Pavia, jeden z najpiękniejszych klasztorów Lombardii.",
    rada: "Klasztor ma własną stację, Certosa di Pavia. Idzie się stamtąd około 20 minut." },
  { id: "stresa", nazwa: "Stresa", szer: 45.883, dl: 8.534, podpis: "p", czas: "60–70 min", skad: "z Milano Centrale",
    opis: "Elegancki kurort nad Lago Maggiore i przystań na Wyspy Boromejskie. Isola Bella ma barokowy pałac i ogrody opadające tarasami do wody.",
    rada: "Przed wyjazdem sprawdź rozkład. Z powodu prac na torach część pociągów bywa zastępowana autobusami." }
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
