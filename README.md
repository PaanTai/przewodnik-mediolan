# Przewodnik po Mediolanie

Strona HTML w kolorach starego włoskiego kina: Mediolan i wycieczki po okolicy. Zwykły HTML, CSS i JavaScript, bez instalowania czegokolwiek.

**Podgląd:** otwórz `index.html` w przeglądarce.

| Plik | Co zawiera |
| --- | --- |
| `js/dane.js` | Cała treść: miejsca, plan, dzielnice, jedzenie, wycieczki, lotniska. Tu dodajesz nowe wpisy. |
| `css/style.css` | Wygląd. Kolory są na samej górze pliku. |
| `css/ruch.css`, `js/ruch.js` | Scena na początku strony, animacje i przejścia. |
| `js/rysunki.js` | Rysunki miejsc w arkadach. |
| `wersja.sh` | Uruchom przed każdą publikacją. Nadaje plikom numer wersji, żeby telefony pokazały nową stronę. |
| `js/swieze.js` | Wczytuje nowszą wersję strony, gdy taka jest na serwerze. |
| `js/teraz.js` | „Co teraz?”: odliczanie do wyjścia w dniu podróży. |
| `js/lista.js` | Lista przed wyjazdem. |
| `js/budzet.js` | Budżet: `koszty` z `PLANY` i własne wydatki w telefonie. |
| `sw.js` | Zapisuje stronę w telefonie, żeby działała bez internetu. |
| `js/plan.js` | Zakładka „Plan”: dni, przystanki i przejścia do miejsc. |
| `index.html` | Układ strony i teksty praktyczne. |
| `js/app.js` | Składa stronę z treści. |
| `js/ustawienia.js` | Klucz do Map Google. |
| `js/gdzie-jestem.js` | Zakładka „Gdzie jestem?”: mapa, lokalizacja, pytanie o odhaczenie. |
| `js/zwiedzone.js` | Zapamiętuje odhaczone miejsca w przeglądarce. |
| `js/mapa.js` | Jeziora, rzeki i granica na mapie (Natural Earth, domena publiczna). |
| `img/jedzenie/` | Zdjęcia dań z Wikimedia Commons, przycięte. Autor i licencja każdego są w `js/dane.js` i pod zdjęciem na stronie; muszą tam zostać. |
| `img/` | Katedra, tramwaj, para na Vespie, dachy i ikona strony. |

## Mapy Google

Bez klucza zakładka „Gdzie jestem?” używa mapy OpenStreetMap. Żeby włączyć Mapy Google:

1. W [Google Cloud](https://console.cloud.google.com/google/maps-apis) włącz „Maps JavaScript API” i utwórz klucz API.
2. Ogranicz klucz do witryny `https://paantai.github.io/*` i do „Maps JavaScript API”. Klucz będzie widoczny w kodzie strony, więc to ograniczenie jest konieczne.
3. Wklej klucz w `js/ustawienia.js`.

Lokalizacja działa tylko przez https (albo localhost) i tylko przy otwartej stronie. Odhaczone miejsca zapisują się osobno na każdym urządzeniu.

Godziny i ceny sprawdzono 28 grudnia 2026. Przy zmianach zaktualizuj też datę w stopce.
