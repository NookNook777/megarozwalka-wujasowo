# Changelog

Format oparty na [Keep a Changelog](https://keepachangelog.com/pl/1.1.0/), numeracja [SemVer](https://semver.org/lang/pl/).
Numer wersji widać w prawym dolnym rogu ekranu tytułowego (`tools/bump.py`).

## [Unreleased]
### Dodane
- Repozytorium: podział kodu na moduły (`src/`), grafiki jako osobne pliki (`assets/`),
  skrypt budujący jeden plik HTML (`tools/build.py`), deploy na GitHub Pages.

## [0.52.12] — 2026-12-22
### Poprawione
- **Pojedyncze kratki mają oba końce.** Platforma z jednej kratki, na przykład na Piętrze 9 przy drabinie, rysowała się samym lewym końcem i wyglądała na uciętą. Dotyczy wszystkich pięter i dachu.

## [0.52.11] — 2026-12-22
### Poprawione
- **Szyb · Piętro 2 — hipis z dolnej kratki wyskakiwał kilka razy.** Wpadał w dziurę z drabiną w podłodze, spadał piętro niżej i wracał do kratki, przez co wyskakiwał w kółko.
  - Teraz przebiega po tej dziurze jak po podłodze.
  - Jeśli mimo to wypadnie z pokoju, przepada na dobre. Liczy się do statystyk, ale bez monet i ulta.

## [0.52.10] — 2026-12-22
### Poprawione
- **Winda towarowa wraca po spadnięciu.** Kto spadł z windy, kiedy dojechała na samą górę, zostawał na dole bez windy, bo stała na górze na zawsze. Teraz po chwili zjeżdża po gracza.
  Spadnięcie w trakcie jazdy działało już wcześniej.

## [0.52.9] — 2026-12-22
### Poprawione
- **Nawalon — drony pod sufitem dają się zestrzelić.** Gdy gracz stał wysoko, na przykład zaraz po wejściu na nowe piętro, dron wisiał w martwej strefie nad jego głową. Strzał w bok szedł za nisko, a strzał w górę wbijał się w strop.
  - Teraz w takiej sytuacji dron lata obok gracza, na wysokości broni.
  - Ma też odrobinę większą strefę trafienia.

## [0.52.8] — 2026-12-22
### Zmienione
- **Parter · Open Space:** informatyk z laptopem stał tuż przy wejściu i nowy gracz nie zdążał zareagować. Teraz zaczyna za strzykawkami, po prawej stronie pokoju.
- **Korpoludki nie chodzą po strzykawkach** — przy kolcach zawracają, jak przy krawędzi platformy.

## [0.52.7] — 2026-12-22
### Poprawione
- **Nawalon — znikający hipisi:**
  - Hipis z wysoko zawieszonej kratki wyskakiwał w górę przez strop i lądował niewidoczny w pokoju wyżej, na przykład na Piętrze 9. Teraz odbija się od sufitu i spada do gracza.
  - Hipis, który spadł szybem do innego pokoju, znikał bez śladu, a gra liczyła go jako zabitego (z monetami gdzieś poza ekranem). Teraz wraca do swojej kratki i po chwili znowu z niej wyskakuje.

## [0.52.6] — 2026-12-22
### Poprawione
- **Nawalon — porządki w sprite'ach wrogów** (po ochroniarzu reszta ekipy):
  - zalane jedno- i dwupikselowe dziurki, przez które prześwitywało tło: hipis, HR-ówa (włosy, dłonie), korpoludek, agent, dron i Prezes;
  - usunięte zabłąkane piksele obok postaci: przy kubku HR-ówy, nad wirnikami drona, pod fotelem Prezesa w spokojnych klatkach;
  - u hipisa zniknęła biała „strzała”, która na jedną klatkę śmierci pojawiała się obok niego.
  - Celowe efekty zostały: iskry, dym, burza, gruz przy wybuchu, zawroty głowy po śmierci.

## [0.52.5] — 2026-12-22
### Poprawione
- **Ochroniarz w Nawalonie — czystszy sprite:**
  - załatane dziurki w sylwetce, przez które prześwitywało tło: wizjer i podbródek przy śmierci, zaciśnięta pięść na pałce, twarz przy szarży;
  - leżące ciało i upuszczona tarcza miały ucięty prosty brzeg i dostały domknięty kontur;
  - usunięte przypadkowe białe i szare piksele na piersi i ramieniu w pierwszych klatkach śmierci.

## [0.52.4] — 2026-12-22
### Poprawione
- **Nawalon — wyjście na szczyt drabiny:** gdy tułów wystaje już nad podłogę, bohater staje prosto i szybko wchodzi na górę.
  Wcześniej przez kilka klatek było widać pozę wspinaczki nad posadzką, a na koniec mignęła klatka skoku.

## [0.52.3] — 2026-12-21
### Poprawione
- **Kopiowanie wyniku po Nawalonie** (C albo klik na ekranie wygranej) nie działało — teraz kopiuje wynik jak na innych mapach.

## [0.52.2] — 2026-12-21
### Zmienione — balans
- **Ult w Nawalonie ładuje się szybciej:** za zabicie wroga +60% (w wieżowcu jest mniej wrogów niż na innych mapach),
  a trafienia w Prezesa ładują pasek tak jak trafienia w B.R.S-a (wcześniej przy Prezesie ładował się tylko powoli z czasem).

## [0.52.1] — 2026-12-21
### Poprawione
- **Rozmowa Marewika z Profesorem po Prezesie** w poprawionej wersji (kwestie były przypisane nie tym postaciom).

## [0.52.0] — 2026-12-21
### Dodane
- **Rozmowy z Profesorem po pokonaniu Prezesa** — osobne dla Badziejka, Nat i Marewika (zamiast tymczasowego tekstu).

## [0.51.9] — 2026-12-21
### Zmienione — balans
- **Rajd Prezesa po dachu jest rzadszy:** raz na 6 ataków zamiast raz na 4. Obrażenia bez zmian.

## [0.51.8] — 2026-12-21
### Zmienione — balans
- **Prezes łagodniejszy:** strzela rzadszymi wachlarzami po 3 kule, z większymi odstępami i wolniej, więc da się przemknąć między pociskami.
  Gęste strumienie zostają na trudniejsze poziomy.
### Dodane
- Na dachu Nawalonu kryje się pewien sekret. Rozejrzyjcie się. 🤫

## [0.51.7] — 2026-12-21
### Poprawione
- **Łysa nie strzela w trakcie ulta:** dopóki trwa promień, zwykłe strzały są zablokowane, tak jak w reszcie gry.
### Zmienione — balans
- **Wylęgarnie dronów w Nawalonie** dają tylko po jednej porcji dronów na całą grę. Kiedy je zestrzelisz, wylęgarnia już nic nie wypuszcza.
  Odradzanie się dronów zostaje na trudniejsze poziomy.

## [0.51.6] — 2026-12-21
### Zmienione — balans
- **Nawalon jeszcze łagodniejszy:** wrogowie i pułapki zadają **55% obrażeń** (było 65%). Prezes i przepaście bez zmian.

## [0.51.5] — 2026-12-21
### Zmienione — Nawalon po testach z Discorda
- **Częstsze checkpointy:** każde nowe piętro zapisuje się samo przy pierwszym stanięciu na pewnej podłodze (krótki napis CHECKPOINT).
  Stare checkpointy dalej odnawiają HP.
- **Monetki i znajdźki przyciągają się do bohatera** z bliska (magnes), a zasięg zbierania jest większy.
  Złotówki nie zostają już na kratkach pod paskiem HUD-u i nie rozlatują się tak daleko.
- **Zabici wrogowie nie wracają**, kiedy cofniesz się do poprzedniego pokoju.

## [0.51.4] — 2026-12-21
### Zmienione — balans
- **Nawalon łagodniejszy:** wrogowie, ich pociski i pułapki (kable, strzykawki, kaloryfery, kawa) zadają **65% obrażeń**.
  Prezes i upadki w przepaść bez zmian.
### Poprawione
- **Zeskok z drabiny:** SKOK na drabinie puszcza ją i bohater spada aż na podłogę (wcześniej po chwili łapał drabinę z powrotem).
  SKOK z kierunkiem dalej odbija w bok, a GÓRA łapie drabinę z powrotem. Podpowiedź na starcie mówi o zeskoku.

## [0.51.3] — 2026-12-21
### Dodane
- **Nawalon: teksty Golden Trio na wejście**, jak na innych mapach. Łysa ma tu wyjątkowo swój: „Kuźwa, znowu do roboty...”,
  Badziejek i Marewik losują ze swoich zwykłych tekstów. Wróciły też teksty przy dobrej passie (8 zabitych bez obrażeń).
### Poprawione
- **Nawalon: śmierć jak w głównej grze** — pełna animacja (wcześniej była ucięta), tekst przy śmierci i czaszka w dymku;
  powrót do checkpointu po 2 sekundach, tak jak na innych mapach.

## [0.51.2] — 2026-12-21
### Poprawione
- **Nawalon: podłoga sięga dołu ekranu.** Pod podłogą prześwitywał pasek tła, teraz bloki podłogi idą do samego dołu.
- **Nawalon: strzykawki w podłodze równo z podłogą.** Betonowa listwa jest na wysokości podłogi, a igły wystają ponad nią
  (wcześniej cały pas był obniżony).
- **Nawalon: dymek hipisa „AAAAAA!” już nie miga ani nie drga.** Pokazuje się, kiedy hipis biegnie na ciebie, i zostaje chwilę
  po wylądowaniu.

## [0.51.1] — 2026-12-21
### Poprawione
- **Nawalon: gra zawieszała się przy wejściu do drugiego pomieszczenia.** Agent w garniturze w pierwszej klatce po wejściu
  do pokoju nie miał jeszcze stanu i gra próbowała go narysować starym sprite'em z prototypu, którego już nie ma.
  Teraz każdy wróg rysuje się tylko własną grafiką. Sprawdzone wszystkie 19 pomieszczeń z każdym bohaterem.

## [0.51.0] — 2026-12-21
### Zmienione
- **Fundacja „Nawalon” od nowa: pionowy wieżowiec** w stylu Mega Mana zamiast poziomej mapy. Wspinasz się non stop w górę
  przez 19 pomieszczeń (recepcja, open space, izolatki, archiwum, winda towarowa, serwerownia, zarząd), a boss czeka na dachu.
  Kamera przeskakuje o cały pokój, są drabiny, kratki do przeskakiwania od dołu, kruszejące kratki, windy, wózki, wiatraki,
  kable pod napięciem, kaloryfery, strzykawki w podłodze i dwa checkpointy.
- **Wspinaczka Golden Trio** — nowe animacje od tyłu (SpriteCook). Na drabinie i w skoku postać celuje prosto albo po skosie,
  a pocisk wylatuje z lufy.
- **Nowi wrogowie (SpriteCook):** hipis w kaftanie wyskakujący z wentylacji, ochroniarz z elektryczną tarczą, pani z HR
  rzucająca kubkami (kawa rozlewa się i parzy), agent, informatyk, drony z kroplówką, fotele-kamikaze, kamery w ścianach.
  Każdy ma animację śmierci.
- **Nowy boss: Prezes Złobastian Zwarcioch-Zimoski** w lewitującym fotelu (SpriteCook): salwy z działka, burza piorunów
  w kałuże, zwarcia podłogi, szarże. Dialog z każdym z trójki, ostatnie słowa, seria wielkich eksplozji ze wstrząsami
  i kupa złomu po walce. Potem przylatuje Profesor (rozmowa tymczasowa).
- Wszystko z innych map: HUD, 3 życia i kontynuacja od checkpointu, złotówki z wrogów, **znajdźki w skrzynkach do rozstrzelania**
  (dopałki, kebab, złotówki), poziomy broni, nadmiar mocy, ulty całej trójki, muzyka bossa i ekran wyniku z rangą.
  Wcześniejsza pozioma wersja Nawalonu z B.R.S-em zniknęła z wyboru map.

## [0.50.0] — 2026-12-20
### Zmienione
- **Nowe pociski Golden Trio** (grafiki z Sorceress) zamiast dotychczasowych kresek. Każda postać ma własny sprajt **na każdy poziom broni**:
  Badziejek żółte smugi (na 3. poziomie ognisty pocisk), Marewik mosiężne naboje z ogonem ognia (na 3. poziomie płonący),
  Łysa różowa plazma (na 3. poziomie świecąca kula z wyładowaniami). Pociski obracają się w kierunku lotu.
- **Błysk z lufy** w kolorze postaci przy każdym strzale (Marewik z kłębem dymu) zamiast białego krzyżyka.
- **Iskra trafienia** w kolorze postaci, gdy pocisk trafi wroga, beczkę, ramię albo bossa. Także w New Łódź City.

## [0.49.7] — 2026-12-20
### Zmienione — balans
- **Moździerz B.R.S-a w Piwnicy łatwiej zniszczyć** (tester: drugie ramię było za trudne): **36 HP** zamiast 45,
  a po strzale da się go trafiać dłużej (ok. 1,6 s zamiast 1,2 s). Tempo i siła strzałów bez zmian.
  Na Farmie i w Nawalonie moździerz zostaje jak był.

## [0.49.6] — 2026-12-19
### Zmienione — balans
- **B.R.S w Piwnicy łagodniejszy** (testerzy: boss zrobił się za trudny): **360 HP** zamiast 480. To pierwsza mapa,
  więc walka ma być krótsza. Na Farmie i w Nawalonie B.R.S zostaje przy 480 HP. Ulty i ramiona dalej zabierają ten sam procent paska.
- **Nadwyżkowa dopałka znów daje +20% ulta** (od 0.47.0 było +10%) i dalej +25 HP nadmiaru mocy. Także w New Łódź City.

## [0.49.5] — 2026-12-19
### Poprawione
- Ikona **magnesu z lodówki**: bez latających złotówek, które przy tej wielkości robiły z niej nieczytelną plamę. Sam magnes, większy i wyraźny.

## [0.49.4] — 2026-12-19
### Poprawione
- Badziejek w Piwnicy: „Sprzedam se i bede miał na nowy kąkuter”. Gwara zostaje (bez ogonków w „moge” i „bede”).

## [0.49.3] — 2026-12-19
### Zmienione
- Rozmowa z Profesorem po BRS-ie: **Łysa i Badziejek mówią do niego „Blizzu”, Marewik „Towarzyszu Profesorzu”**.
- **Badziejek w Piwnicy** ma własny dialog: pyta o „długasa”, z którym miał grać we Frotnite, i bierze złom z BRS-a na nowy „kąkuter”.
  Dialogi można teraz ustawiać osobno dla każdej mapy i postaci.

## [0.49.2] — 2026-12-19
### Zmienione
- Wybuchy BRS-a: **ekran lekko trzęsie się przez całą serię eksplozji** (w poziomie i trochę w pionie), mocniej przy każdym huku.
  Wstrząsy gasną zaraz po wielkim wybuchu, więc wrak i Profesor pojawiają się już na spokojnym ekranie.

## [0.49.1] — 2026-12-19
### Zmienione
- Ostatnie słowa BRS-a nie są już w kolczastym dymku, który nie mieścił tekstu. Teraz to **trzęsący się napis jak wrzask Ghosta w Łodzi**,
  w różu BRS-a, w dwóch linijkach wyśrodkowanych nad nim, rysowany nad wybuchami i scenografią.

## [0.49.0] — 2026-12-19
### Dodane
- **Nowe zakończenie walki z BRS-em.** Pokonany BRS rzuca na odchodne: „Badziejku / Ciotka / Wuja, na następnych zawodach cię pokonam!”,
  i dopiero potem go rozsadza. Po wielkim wybuchu zostaje **dymiąca kupa złomu** (nowa grafika), z której nie da się już nic rozpoznać.
- **Profesor teleportuje się po walce**, gratuluje, a na pytanie o ciało „tego placka” odpowiada, że niestety ani śladu.
  Ostrzega przed nowymi niebezpieczeństwami, każe iść za sobą na następną misję i znika. **Dopiero potem jest ekran wyniku z rangą.**
  Złotówki z BRS-a można jak dotąd zebrać przed jego przybyciem.
### Zmienione
- Seria eksplozji BRS-a rusza chwilę później, żeby dało się przeczytać jego ostatnie słowa. Kwestia zwycięstwa bohatera pada po wybuchach.

## [0.48.0] — 2026-12-19
### Dodane
- **Wielki finał BRS-a**: po pokonaniu Agent B.R.S rozsadza seria dużych eksplozji (ogniste kule, wybuchy z odłamkami,
  dwie kolumny ognia z grzybem dymu), z drżeniem ekranu i hukiem. Na koniec jeden ogromny wybuch z białym błyskiem, pod którym BRS znika.
  Nowe grafiki eksplozji w `assets/fx/` (Sorceress), gotowe do użycia przy innych bossach.

## [0.47.1] — 2026-12-19
### Poprawione
- **Muzyka znów gra w wersji jednoplikowej** (artefakt). Utwory wklejone w plik są teraz dekodowane bezpośrednio,
  bez `fetch()`, który strona artefaktu zaczęła blokować. Na GitHub Pages nic się nie zmienia.

## [0.47.0] — 2026-12-19
### Dodane
- **Nadmiar mocy** (propozycja testerów): dopałka zebrana przy broni na poziomie 3 daje **+25 HP ponad pasek** (maks. +50) i +10% ulta.
  Widać go jako złoty odcinek doklejony za paskiem zdrowia. Obrażenia (także upadek w przepaść) najpierw zjadają nadmiar, potem HP;
  kamizelka dalej połowi każde trafienie. Nadmiar nie wygasa, trwa do końca mapy, więc chroni też poziom broni przed utratą przy śmierci.
  Dopiero dopałka przy pełnym nadmiarze zamienia się w ulta i złotówki jak dotąd. Działa też w New Łódź City (również z apteczki Profesora).

## [0.46.3] — 2026-12-19
### Zmienione
- **Nowe ikony wszystkich znajdziek**: dopałka, kamizelka, energetyk, klapki, kanapka, magnes, kawa, petardy, Amelinium, kapsle,
  chomik Tuptuś, pierogi, kebab, nalewka, smalec, złotówka i kapsuła z bronią. Większe, wyraźniejsze, z obrysem i jednym światłem — w stylu reszty grafik.

## [0.46.2] — 2026-12-18
### Poprawione
- New Łódź City: **Łysa nie podskakuje już podczas ulta**. Skok w trakcie promienia zostawiał postać w górze, a promień na ziemi.
  Teraz jak w głównej grze: podczas promienia stoi i omiata pasy góra–dół. Jeśli odpali ulta w powietrzu, promień leci z wysokości postaci, aż wyląduje.

## [0.46.1] — 2026-12-11
### Zmienione
- New Łódź City: **Profesor teleportuje się dopiero na końcu ulicy** (zielony błysk), gada, a potem **przywołuje apteczkę teleportem**
  tuż przed sobą. Wcześniej stał tam od początku razem z apteczką. Do końca rozmowy trzyma gracza na krok od siebie.
### Poprawione
- Złotówki i fanty z krawędzi ekranu nie ciągną się już za graczem przy przewijaniu. Wypadają w zasięgu, a potem leżą w miejscu.

## [0.46.0] — 2026-12-11
### Dodane
- **Profesor Compendiusz Von Blizzman** pojawia się w grze po raz pierwszy: na końcu ulicy w New Łódź City, przed wejściem do zaułka.
  Szalony naukowiec (siwa czupryna, gogle, kitel, fiolka z zielonym kwasem) z własną animacją i portretem do dialogów.
  Wita bohatera po swojemu („Siema, Nat!”, „Cześć, Marewik!”, „O, to ty Badziej.”) i ma coś na walkę z bossami.
- **Apteczka Profesora przed bossami**, jak checkpoint przed bossem w Piwnicy: weź ją albo w nią strzel. Daje **pełne HP** i **+1 poziom broni**
  (przy pełnej broni +10 zł). Bez niej Profesor nie puszcza dalej. Potem znika w zielonym obłoku i można iść do zaułka.

## [0.45.7] — 2026-12-11
### Zmienione
- New Łódź City: **kałuża ognia z mołotowa Butelkarza pali się ok. 7 s** (było ok. 2,7 s), więc realnie zamyka kawałek ulicy.
  Dalej parzy za 6 co pół sekundy; przeskoczyć można jak dotąd.

## [0.45.6] — 2026-12-11
### Zmienione
- New Łódź City: **Dresopunk szarżuje od razu**, gdy tylko cały wejdzie na ekran (krótszy zamach, ok. 1/4 s). Potem szarżuje częściej,
  z większej odległości i z dalszego pasa, mocniej skręca w stronę gracza i szybciej się regeneruje po pudle.

## [0.45.5] — 2026-12-11
### Poprawione
- New Łódź City: kupka śmieci z prawego dolnego rogu UL. LUTOMIERSKIEJ przesunięta między areny. Stała na samej krawędzi ekranu,
  w połowie za kadrem; wrogowie już od 0.45.3 przez nią przechodzą, a teraz nie zasłania też wejścia na arenę.

## [0.45.4] — 2026-12-11
### Zmienione
- New Łódź City: **krótsze przestoje między falami.** Następna fala rusza, gdy padnie ostatni żywy wróg (nie trzeba czekać, aż zgasną trupy),
  przerwa między falami jest ok. 3× krótsza, wrogowie wchodzą bliżej krawędzi i szybkim krokiem, dopóki nie są na ekranie,
  a w fali wchodzą jeden po drugim w krótszych odstępach. W teście ulica od startu do zaułka przeszła się o ok. 1/3 szybciej.

## [0.45.3] — 2026-12-11
### Dodane
- New Łódź City: **lekki magnes na fanty.** Złotówki, kebaby i dopałki w promieniu ok. 55 px same podjeżdżają do bohatera, a zbierają się z trochę większego obszaru.
### Poprawione
- Wrogowie nie zatrzymują się już na koszach, automatach i kupkach śmieci (rekwizyty blokują tylko gracza). Wcześniej wróg potrafił utknąć
  na kupce śmieci w prawym dolnym rogu i fala nie dawała się skończyć, dopóki kupka nie została rozwalona.
- Fanty wypadające z wroga przy krawędzi ekranu lądują w zasięgu bohatera (wcześniej mogły zostać za krawędzią, nie do zebrania).

## [0.45.2] — 2026-12-11
### Zmienione
- New Łódź City: **Dresopunk szarżuje**. Z dystansu przykuca na ok. 1/3 sekundy (kurz spod butów, dźwięk zamachu), potem biegnie na gracza
  i jak dobiegnie, od razu wali kijem (12 obrażeń). Jeśli minie gracza albo nie zdąży, odpuszcza i wraca do zwykłego podchodzenia.
  Unik: zejdź z jego linii albo przeskocz.

## [0.45.1] — 2026-12-11
### Poprawione
- New Łódź City: pociski (flaszki Butelkarza, fala z maczety Ghosta, kule wrogów i bohaterów) rysują się teraz w kolejności głębokości
  jak postacie. Flaszka rzucona zza tramwaju chowa się za nim, a fala Ghosta sunąca dalszym pasem nie wyskakuje już przed gracza.

## [0.45.0] — 2026-12-11
### Zmienione
- **New Łódź City w nowej formie: chodzona bijatyka w stylu Double Dragon / Final Fight (ze strzelaniem).**
  Chodzisz po ulicy także w głąb (GÓRA / DÓŁ), skaczesz nad pociskami i kałużami ognia. Mapę wybiera się jak dotąd (MENU → MAPA).
  - Cztery areny z falami wrogów na memicznych ulicach Bałut: UL. LUTOMIERSKA, UL. RYBNA, UL. LIMANOWSKIEGO (z tramwajem) i BAŁUCKI RYNEK.
    Przy wejściu na arenę wjeżdża niebieska tabliczka z nazwą ulicy, kamera staje do końca fal, a potem „IDŹ, BO SIĘ ŚCIEMNIA”.
  - Gang Ghosta, każdy z własnymi animacjami: **Dresopunk** (kij z gwoździami), **Neonka** (serie z uzi), **Butelkarz** (każda flaszka to mołotow
    z kałużą ognia) i **Kark** (drzwi od auta jako tarcza; z przodu nie przebijesz, trzeba z wyskoku albo od tyłu).
  - Wrogów da się trafić dopiero, gdy cali wejdą na ekran, i dopiero wtedy mogą strzelać.
  - **Robot Barto Express** co jakiś czas przejeżdża przez ulicę; zestrzel go, to zostawi dopałkę i złotówki.
  - **Tramwaj na Limanowskiego**: krótkie ostrzeżenie (ok. 0,9 s) i 55 obrażeń z ogłuszeniem; nietykalność i ulty nie chronią, trzeba zejść z torów.
  - Poziom broni rośnie z dopałek jak na innych mapach, ale strzały rozchodzą się w głąb ulicy.
  - Neony i szyldy z napisami: MEMEFAKTURA, ŻABKA 2077, MEMPK, PIWO 24H, ZAKŁADY U BUKA, MEGAZUS, LOVE KROVE, BAR U ZBYCHA, LOMBARD, CHWILÓWKI, SKUP ZŁOMU, GSM, BARBER.
- **Nowi bossowie w zaułku przy UL. PIWNA, pod klubem KLUB DE WOLAJ: Lady M i Ghost Rypiarz** (zamiast walki z poprzedniej wersji mapy).
  - **Lady M**: szybka, z dwoma pistoletami. Celownik, który goni gracza i po zablokowaniu strzela, seria w biegu, salto ze strzałami, odskoki.
    Przy przeładowaniu („Przeładowuję!”) dostaje podwójne obrażenia. Cały czas się z gracza nabija („Za wolno, kolego!” / „koleżanko!” przy Łysej).
    Po porażce teleportuje się.
  - **Ghost Rypiarz** spada z nieba, gdy Lady padnie: shotgun z bliska, maczeta, kopnięte puszki, fala z maczety sunąca po ziemi
    (unik: skok albo zejście z linii) i taran (42 obrażeń, odrzut, ogłuszenie). Po taranie w ścianę jest oszołomiony i dostaje ×1,5.
    Poniżej 40% HP wpada w furię, a po 70 s walki w szał (enrage): taranuje bez przerwy. Licznik „SZAŁ ZA” widać pod paskiem życia.
  - Dialogi w stylu reszty gry (portrety, ramka u dołu), dymki tego samego kształtu co u B.R.S-a.
    Na koniec Ghost klęka i wrzeszczy „NnNiiIieEeEeEeEe!!!!11”.
- Na mapie działa to, co na pozostałych: 3 życia i kontynuacja (od początku, od UL. LIMANOWSKIEGO albo od bossów), pauza z głośnością,
  ulty z cutscenkami, docinka (V), teksty na wejście / przy dobrej passie / przy śmierci, ekran zwycięstwa ze statystykami i rangą.
  Marewik dostaje o 20% mniej obrażeń, tak jak wszędzie.
### Poprawione
- Po wybraniu „Enter: kontynuuj” na ekranie GAME OVER gra nie włącza się już od razu w pauzie.

## [0.44.1] — 2026-12-07
### Zmienione — balans
- **Agent B.R.S był za miękki** (tester: boss w 9 s Łysą). Boss ma teraz **480 HP** (było 160), a trafienie
  w głowę liczy się **×2** (było ×3). Przy dobrej grze walka trwa ok. 4–5× dłużej.
- Ulty i zniszczenie ramion skalują się z HP bossa, więc dalej zabierają tyle samo procent co wcześniej
  (promień Łysej 25%, flesz Badziejka 25%, ramię 7,5%).

## [0.44.0] — 2026-12-07
### Dodane
- **Logo studia Wujasoft Games na starcie.** Po włączeniu gry plansza „NACIŚNIJ COKOLWIEK”, potem pikselowe logo
  discorda WUJASOWO (ring z wąsem) spada z odbiciem, litery WUJASOFT wskakują po kolei, a na koniec błyska napis GAMES; wąs na koniec drga.
  Do tego dżingiel w stylu NES (syntezator, bez plików), głośność według suwaka MUZYKA. Każdy klawisz, klik albo przycisk pada pomija logo.
- Dzięki planszy startowej przeglądarka odblokowuje dźwięk od razu, więc muzyka menu gra już na ekranie tytułowym.
- AUTORZY: nagłówek „WUJASOFT GAMES”.

## [0.43.0] — 2026-12-07
### Dodane
- **Muzyka Fundacji „Nawalon”** (97 BPM) — mapa ma wreszcie własny motyw zamiast muzyki z Piwnicy.
  Głośność wyrównana do pozostałych poziomów (~−14 LUFS).

## [0.42.4] — 2026-12-05
### Dodane
- Nowy tekst przy dobrej passie dla całej trójki: „Ale jestem sleeeeeej! ♥” (z czerwonym serduszkiem).
- Czcionka Wujas Pixel: dodany znak serduszka ♥.

## [0.42.3] — 2026-12-04
### Usunięte
- Kibic z planszą wycofany z gry — wróci później w nowej wersji (z transparentem na patyku).

## [0.42.2] — 2026-12-04
### Zmienione
- **Kibic zmniejszony do rozmiaru bohaterów.** Na jego małej planszy widać bazgroły, a hasło pokazuje się
  w powiększeniu nad jego głową, gdy bohater podejdzie bliżej. Nie nachodzi już na dekoracje.

## [0.42.1] — 2026-12-04
### Zmienione
- Kibic z planszą: nowe hasła („NUK LEPSZY”, „CO TO AI?”, „BADZIEJ KRUL”, „KTO TO SINGAPUR”, „JESTEM NA DIECIE”,
  „WILL CODE FOR FOOD”, „JESTEM TU ZA KARĘ”, „KTÓRĘDY DO WYJŚCIA?”, „BRYS POMUSZ!”, „BENDE KRADŁ GRE!”)
  plus zostają „GDZIE MÓJ SMALEC?”, „SMALEC PYCHA!” i „NIE KARMIĆ”. Plansza mieści teraz do 3 linijek.

## [0.42.0] — 2026-12-04
### Dodane
- **Kibic z planszą.** Na każdej mapie, raz, w losowym wolnym miejscu stoi pulchny kibic z planszą,
  a na planszy losuje się hasło (np. „GDZIE MÓJ SMALEC?”, „GG EZ”, „PLACKI DO BOJU!”). Stoi za dekoracjami,
  nie zasłania dziur, beczek, checkpointów, platform ani rzędów złotówek.

## [0.41.5] — 2026-12-03
### Dodane
- **Farma: nowy dialog Marewika z B.R.S-em** (Andżej, okradziona piwnica i ocalały Mercedes).

## [0.41.4] — 2026-12-03
### Dodane
- **Nawalon: nowy dialog Łysej z B.R.S-em** („Ko-lo-nia spe-cjaaaal-naaaaa!…”, Singapur, smalec i kajet).
- Czcionka Wujas Pixel: dodany znak nutki ♪.

## [0.41.3] — 2026-12-03
### Poprawione
- Farma, dialog Badziejka z B.R.S-em: „Ten placek Singapur wszystko wpierdolił.” (było „Te placek”).

## [0.41.2] — 2026-12-03
### Zmienione
- Znajdźka „Folia aluminiowa” nazywa się teraz **„Amelinium”** (działanie bez zmian: tarcza na 10 s).

## [0.41.1] — 2026-11-30
### Dodane
- Nowe teksty przy dobrej passie (losowane, bez powtórki dwa razy z rzędu):
  - Marewik: „Warolant to myyyy!”, „I cyk, do zgłoszenia...”
  - Badziejek: „Skilla nie kupisz...”, „Ajm from Polend, kurrwaa!”
  - Łysa: „Sklej dziurę...”, „To chyba ten łyk talentu...”

## [0.41.0] — 2026-11-30
### Dodane
- **Teksty przy dobrej passie.** Co 8 zabitych wrogów z rzędu bez otrzymania obrażeń bohater się chwali:
  Badziejek „Ale jestem męski!”, Marewik „Sie gra, sie ma...”, Łysa „Który następny?!”.
  Trafienie albo upadek do dziury zeruje passę; tarcza, nietykalność i ult jej nie przerywają.

## [0.40.0] — 2026-11-30
### Dodane
- **Teksty zwycięstwa** po pokonaniu bossa, w dymku nad bohaterem: Marewik „To jest nasz plej!”,
  Badziejek „Pan Paaaweł, kurrrwaaaa!”, Łysa „I won do spawna, placku!”.

## [0.39.1] — 2026-11-30
### Zmienione
- Znaczek „18+” na ekranie tytułowym: dopisek „UWAGA! MOCNO PRZEKLINAJO!”.

## [0.39.0] — 2026-11-30
### Dodane
- **Teksty przy śmierci** w dymku nad bohaterem: Marewik „Chyba za mało kawusi...”, Badziejek „Ja już się nażyłem,
  pierdolę”, Łysa „No co za placki...”. Animacja śmierci trwa chwilę dłużej (2 s zamiast 1,6 s), żeby dało się przeczytać.
- **Ekran tytułowy: oznaczenie „18+”** w lewym dolnym rogu (PRZEKLEŃSTWA · KAWUSIA).

## [0.38.1] — 2026-11-30
### Zmienione
- Łysa: tekst na wejście „Natusia znowu na tanku... A nie, czekaj...” zastąpiony przez „Dawać na środek, paruwy!”.

## [0.38.0] — 2026-11-30
### Dodane
- **Teksty na wejście (jak w Overwatchu).** Na starcie mapy bohater rzuca losowy tekst w komiksowym dymku
  (bez powtórki tego samego dwa razy z rzędu):
  - Badziejek: „ŁUTUTUTUTU!”, „Walę ich na dziurę!”, „Szybciej bo się ściemnia!”
  - Łysa: „Siema placki!”, „Jazda z nimi!”, „Natusia znowu na tanku... A nie, czekaj...”
  - Marewik: „Najpierw obowiązki, potem kawusia...”, „Znów nie mogę spać...”, „To wina Blizza, ale nie moja.”

## [0.37.1] — 2026-11-23
### Poprawione
- **Telefony: przypadkowe przybliżanie ekranu.** Szczypanie dwoma palcami i podwójne tapnięcie nie powiększają już gry
  (blokada w ustawieniach strony, w stylach i w obsłudze dotyku, także na iPhonach). Gdyby przeglądarka i tak przybliżyła
  widok, gra sama wraca do normalnej skali.

## [0.37.0] — 2026-11-23
### Dodane
- **Nowa mapa (podgląd): Fundacja „Nawalon”** — biurowiec korporacji skrzyżowany z oddziałem psychiatrycznym.
  Wybór w menu **MAPA → NAWALON**, klawiszem **F** albo adresem `?nawalon`. Ekran tytułowy krąży teraz po czterech mapach.
  - tło: open space z kolumnami, oddział z izolatkami i pokój socjalny, w oddali korytarz z kratami;
  - dziury to **zalana serwerownia** piętro niżej — iskry i łuki prądu na wodzie;
  - beczki zastąpiły **butle z tlenem**; platformy: biurka, nosze, kanały wentylacyjne, regały;
  - dekoracje: dystrybutor wody, ksero, wózek inwalidzki, kroplówka, szafka na akta, fikus, defibrylator, niszczarka, znak „mokra podłoga”, łóżko z pasami.
  - Na razie wrogowie, boss i muzyka jak w Piwnicy — zombiaki i boss Fundacji w następnej części.

## [0.36.3] — 2026-11-23
### Poprawione
- **Złotówki z bossa**: po pokonaniu B.R.S. ekran wygranej nie wyskakuje już od razu. Po wybuchach jest czas na
  zebranie monet (napis „ZBIERAJ ZŁOTÓWKI!”) — wygrana pojawia się, gdy na ekranie nie zostanie żadna moneta,
  najpóźniej po ok. 6 s. Ten czas nie liczy się do czasu przejścia w statystykach.

## [0.36.2] — 2026-11-23
### Poprawione
- **Badziejek: „pusty obrys” nad włosami.** W kilku klatkach biegu, stania, skoku, strzału i trafienia nad fryzurą
  wisiały resztki konturu bez wypełnienia (widać było, jak „podnosi się” obrys). Usunięte.
- **Badziejek: ucięta broń przy celowaniu w górę.** Lufa była oderwana od karabinu (wisiała osobno przy twarzy).
  W każdej klatce celowania w górę dorysowana ciągła lufa od rąk do wylotu, w którym pojawiają się pociski.

## [0.36.1] — 2026-11-22
### Poprawione
- Farma i New Łódź City: tło zabudowy wisiało kilka pikseli nad ziemią (podstawy budynków nad poziomem,
  na którym stoją postacie i rekwizyty). Panele obniżone o 8 px — budynki stoją teraz na trawie / chodniku.

## [0.36.0] — 2026-11-22
### Dodane
- **Wybór mapy w menu głównym**: pozycja **MAPA** (← / → albo klik: Piwnica / Farma / Łódź). Wcześniej był tylko
  ukryty klawisz F i — odkąd ekran tytułowy przewija wszystkie mapy — nie było widać, która jest wybrana.
  Po zmianie tło od razu przeskakuje na wybraną mapę, a wybór zapamiętuje się w przeglądarce. Klawisz F dalej działa.
### Zmienione
- Pozycje menu głównego trochę mniejsze, żeby sześć pozycji zmieściło się pod maszerującą trójką.

## [0.35.1] — 2026-11-22
### Poprawione
- **Statystyki: wrogowie i złotówki dawały się nabijać.** Po „kontynuuj” wracali wrogowie, beczki i złotówki zza
  checkpointu, które gracz już zabił / rozwalił / zebrał — więc można było mieć np. 52/37 wrogów i podwójne monety.
  Teraz to, co raz zniknęło, nie wraca przy kolejnych kontynuacjach.
- **Szczury wzywane przez B.R.S.** w szale nie liczą się już do licznika wrogów (licznik dotyczy tylko 37 wrogów
  rozstawionych na mapie, więc nie przekroczy już x/37).

## [0.35.0] — 2026-11-22
### Dodane
- **Muzyka Farmy Badzieja** (autor: Nook, 144 BPM). Każda z trzech map ma teraz własny utwór.
- Plik miał szczyty tuż pod 0 dB (ryzyko przesteru po kompresji do MP3): delikatny limiter do −1,5 dB i wyrównanie
  głośności do ok. −14 LUFS jak reszta muzyki; szew pętli wygładzony mikroprzenikaniem 2 ms.

## [0.34.0] — 2026-11-22
### Dodane
- **Muzyka New Łódź City** (autor: Nook, 110 BPM). Gra na mapie Łodzi (podgląd: F na ekranie tytułowym);
  Walka z bossem i dżingle bez zmian.
- Szew pętli wygładzony mikroprzenikaniem 2 ms (koniec i początek pliku były na różnych poziomach — groził klik).

## [0.33.1] — 2026-11-22
### Zmienione
- Progi czasu w punktacji dopasowane do realnych przejść (ok. 2 min, najlepsi trochę szybciej):
  czas mapy — pełne 15 pkt do **1:45**, zero przy 5:00; czas bossa — pełne 10 pkt do **0:45**, zero przy 2:30.

## [0.33.0] — 2026-11-22
### Zmienione
- **Ranga liczona ze wszystkich statystyk** (0–100 pkt): deseczki 30 (0 śmierci = 30, 1 = 15, 2 = 5),
  obrażenia 20 (0 → 150), czas mapy 15 (≤4:00 → 10:00), czas bossa 10 (≤1:00 → 3:00), wrogowie 10 (odsetek zabitych),
  celność 10 (≥60% → 20%; Łysa z minigunem ≥45% → 15%), złotówki 5 (do 100).
  Progi: **SZ** ≥90 pkt **i zero deseczek**, A ≥75, B ≥55, C ≥35, D poniżej.
- Na ekranie wygranej i w kopiowanym wyniku widać punkty oraz zabitych wrogów jako „x/37”.

## [0.32.1] — 2026-11-22
### Zmienione
- **Rangi mają nazwy** (od Nooka): **SZ** — Sztos Nad Sztosami (zamiast S), **A** — Admin Serwa,
  **B** — Bito Ale I Obito, **C** — Co Ja Robię, **D** — Deska Klub. Nazwa widnieje pod literą rangi
  i trafia do kopiowanego wyniku.

## [0.32.0] — 2026-11-22
### Dodane
- **Statystyki po mapie** na ekranie wygranej: czas przejścia, czas walki z bossem, zabici wrogowie, zebrane złotówki,
  deseczki (śmierci), przyjęte obrażenia, celność i **ranga** (S: bez śmierci i ≤60 obrażeń, A: bez śmierci,
  B: 1 śmierć, C: 2, D: więcej). Statystyki przechodzą przez „kontynuuj”.
- **Kopiowanie wyniku na Discorda**: klawisz **C** (albo stuknięcie w ekran na telefonie) kopiuje gotowy tekst
  z emotkami do schowka.

## [0.31.0] — 2026-11-22
### Zmienione
- **Krótszy zasięg strzałów**: pociski lecą ok. 360 px (ponad pół ekranu) i znikają, zamiast przelatywać cały ekran.
  Dotyczy też pestek chomika Tuptusia.
- **Trafienia tylko w to, co widać**: wrogowie i beczki przy samej krawędzi ekranu (częściowo poza kadrem)
  nie przyjmują już obrażeń — trzeba ich mieć w polu widzenia.
### Poprawione
- **Tylne ramię B.R.S.** dało się trafić tylko teoretycznie: korpus łapał wszystkie pociski, zanim doleciały.
  Teraz, gdy ramię jest odsłonięte (rzut torbą i chwilę po nim), pociski na jego wysokości przelatują przez korpus
  i je ranią.
- **Szczury przy przepaściach** zawsze zawracają na krawędzi, także tuż po zmianie kierunku w pogoni za graczem
  (wcześniej w tej chwili potrafiły wbiec w dziurę).

## [0.30.2] — 2026-11-21
### Zmienione
- **Ekran wyboru postaci** ma w tle tę samą pętlę map co ekran tytułowy (Piwnica → Farma → New Łódź City
  z przenikaniem), przyciemnioną, żeby karty były czytelne. Zastępuje dawną statyczną rozmytą grafikę.

## [0.30.1] — 2026-11-21
### Zmienione
- Trójka bohaterów na ekranie tytułowym maszeruje dokładnie na środku ekranu, pod logo (Marewik w samym środku).

## [0.30.0] — 2026-11-21
### Dodane
- **Ekran tytułowy pokazuje wszystkie trzy mapy**: Piwnica → Farma → New Łódź City i od nowa. Kamera jedzie
  bez przerwy, każda mapa trwa ok. 12 s, a zmiana to płynne 1,5-sekundowe przenikanie, z trójką bohaterów
  maszerującą przez cały czas. Wybór podglądu klawiszem F nadal decyduje o mapie w grze.

## [0.29.3] — 2026-11-21
### Usunięte
- New Łódź City: właz z parą (nie wyglądał dobrze ani jako przedmiot, ani zatopiony w chodniku).

## [0.29.2] — 2026-11-21
### Poprawione
- New Łódź City: **właz** nie stoi już na chodniku jak przedmiot — sama pokrywa jest zatopiona w nawierzchni,
  a nieruchoma para z grafiki zastąpiona animowanymi różowymi kłębami unoszącymi się z włazu.

## [0.29.1] — 2026-11-21
### Zmienione
- Pasek ULT w HUD na tej samej wysokości i tej samej grubości co pasek zdrowia (wcześniej był wyżej i cieńszy).

## [0.29.0] — 2026-11-21
### Dodane
- **Własna ziemia Farmy i New Łódź City** (od Nooka) zamiast przebarwionych kafli z Piwnicy. Farma: trawa,
  polna droga z koleinami, a pod spodem korzenie, kamienie, podkowa, dżdżownice i butelka. Łódź: popękany chodnik
  z neonowym krawężnikiem i kałużami, a pod spodem kable, światłowody, rury i stare tory tramwajowe.
- Krawędzie dziur dopasowane kolorem do ziemi każdej mapy.

## [0.28.3] — 2026-11-21
### Poprawione
- **Małe ą i ę** w czcionce: miały literę ściśniętą do góry, żeby zmieścić ogonek. Teraz są normalnej wysokości
  jak a i e, a ogonek zwisa pod linią — „taśmą”, „się”, „Ciężki” czytają się naturalnie.

## [0.28.2] — 2026-11-21
### Poprawione
- **Polskie wielkie litery w czcionce**: Ą Ć Ę Ń Ó Ś Ź Ż wyglądały jak małe (czcionka ściskała literę, żeby zmieścić
  akcent). Teraz mają pełną wysokość jak reszta wielkich liter, akcent i kropka siedzą nad literą, a ogonki pod nią.
  Napisy typu „ZOSTAŁO ŻYĆ” czy „NEW ŁÓDŹ CITY” wyglądają wreszcie poprawnie.
- Zmieniona czcionka nazywa się teraz „Wujas Pixel” (wymóg licencji OFL dla zmodyfikowanej Press Start 2P).

## [0.28.1] — 2026-11-21
### Poprawione
- Nazwa mapy na starcie poziomu zgodna z podglądem: „… NA FARMIE BADZIEJA!”, „… W NEW ŁÓDŹ CITY!”
  (wcześniej zawsze była Piwnica). To samo na ekranie wygranej: „FARMA ZALICZONA!”, „NEW ŁÓDŹ CITY ZALICZONE!”.

## [0.28.0] — 2026-11-21
### Dodane
- **Zmiana klawiszy na PC** (sugestia testerów). W menu **STEROWANIE** każda akcja ma dwa pola na klawisze:
  wybierasz pole (strzałki + Enter albo kliknięcie), naciskasz nowy klawisz i gotowe. Jeśli klawisz był
  przypisany gdzie indziej, zostaje tam zwolniony (pole pokazuje „—”). Przycisk **PRZYWRÓĆ DOMYŚLNE** wraca
  do ustawień fabrycznych. Ustawienia zapamiętują się w przeglądarce.
- Zarezerwowane i nieprzypisywalne: Enter / Esc / P (pauza) oraz Spacja (zawsze skok), żeby nie dało się
  zablokować gry. Menu dalej obsługują strzałki/WASD + Enter, a pad działa bez zmian.

## [0.27.2] — 2026-11-21
### Dodane
- Podgląd New Łódź City: **11 miejskich rekwizytów** (robocia głowa, automat z napojami, Fiat z ramieniem robota,
  projektor holo, wór śmieci, hulajnoga, serwery, wózek z pierogami, parujący właz, neonowa strzałka, kosz z buźką),
  **toksyczne beczki** zamiast beczek ze ślimem, **neonowy ściek** w dziurach (płynąca faktura z bąblami)
  i **4 platformy** na zmianę: lewitująca, rusztowanie, skrzynie, rząd klimatyzatorów.
- Platformy rozjaśnione i z cyjanową krawędzią, żeby nie ginęły na ciemnym tle.

## [0.27.1] — 2026-11-21
### Poprawione
- **Wydajność podglądów Farmy i New Łódź City**: gra mocno zwalniała, bo przebarwienie ziemi było nakładane filtrem
  na każdy kafel w każdej klatce. Teraz kafle przebarwiają się raz, przy pierwszym użyciu. Wszystkie trzy mapy
  znowu chodzą w pełnych 60 kl./s.
- W New Łódź City dziury mają różowy neonowy ściek (zamiast przebarwionego ślimu).

## [0.27.0] — 2026-11-21
### Dodane
- **Podgląd teł New Łódź City** (poziom 3, w budowie). Klawisz **F** na ekranie tytułowym przełącza teraz po kolei:
  Piwnica → Farma → New Łódź City (albo adres z `?lodz`). Nocna panorama z różowym księżycem, billboardami
  z pierogiem i kotem, oraz 8 paneli: kamienice z neonami (4 warianty z latarniami po bokach), fabryki z czerwonej cegły
  (2) i przystanki tramwajowe (2) w kolejności A·B·A·C·A·B·A·C, więc nic się nie powtarza w obrębie poziomu.
- Tła wycięte z zielonego tła (magenta zlewałaby się z neonami), wyrównane do jednej linii ziemi i lekko przygaszone;
  ziemia tymczasowo przebarwiona na fiolet, krawężnik z różowym neonem.

## [0.26.5] — 2026-11-20
### Poprawione
- Podgląd Farmy: rekwizyty nie nachodzą już na siebie ani na inne elementy. Rozkład omija dziury z gnojówką,
  beczki po kapuście, checkpointy i niskie platformy (wysokie rzeczy, jak strach na wróble, nie stoją pod nimi),
  i trzyma odstęp między dekoracjami.

## [0.26.4] — 2026-11-20
### Usunięte
- Podgląd Farmy: przyczepa jako platforma (wyglądała źle). Platformy to teraz na zmianę bela siana i stos palet.

## [0.26.3] — 2026-11-20
### Dodane
- Podgląd Farmy: **gnojówka w dziurach** zamiast zielonego ślimu. Faktura z Sorceress powoli płynie i lekko faluje,
  co jakiś czas wyrasta i pęka bąbel, unosi się zielona smrodliwa chmurka, a z krawędzi kapie brązowa maź.
  Wpadnięcie do dziury robi brązowy bryzg z plaśnięciem.

## [0.26.2] — 2026-11-20
### Dodane
- Podgląd Farmy: **krowie placki** (3 rozmiary, jeden z muchami) na ziemi i **platformy** na zmianę:
  bela siana, skrzynia przyczepy, stos palet. Pełna przyczepa z kołami czeka na użycie przy ziemi.

## [0.26.1] — 2026-11-20
### Dodane
- Podgląd Farmy: **12 wiejskich rekwizytów** (beczka po kapuście, ul, telewizor, strach na wróble w dresie, krasnal z piwem,
  łabędź z opony, wanna-poidło, butla gazowa, gąsior, psia buda, rower „damka”, wiadro z obierkami) jako dekoracje,
  a beczki z kwasem zastąpione beczkami po kapuście. Mechaniki (wybuchy, pszczoły itd.) dojdą przy budowie poziomu.

## [0.26.0] — 2026-11-20
### Dodane
- **Podgląd teł Farmy Badzieja** (poziom 2, w budowie). Włącza się klawiszem **F** na ekranie tytułowym
  albo adresem z `?farma`. Na razie to same tła na planszy Piwnicy: dalszy plan (wieś, kościół, bocian)
  i 6 paneli zabudowy (stodoły, obory z kurnikiem, chałupy ze studnią) w kolejności A1·B1·A2·C1·A1·B2·A2·C2,
  więc przez cały poziom nic się nie powtarza. Ziemia tymczasowo przebarwiona na polną drogę.
- Tła: wycięte z magentowego tła, wyrównane do jednej linii ziemi, lekko przygaszone, żeby postacie się odcinały;
  dalszy plan odbity lustrzanie, żeby łączył się bez szwu.

## [0.25.0] — 2026-11-20
### Dodane
- **Urozmaicone tło piwnicy**: dwa nowe panele ściany (od Nooka) przeplatane z dotychczasowym w kolejności A·B·A·C,
  więc ściana nie powtarza się już co ekran. Panele dopasowane skalą, wysokością podłogi i kolorystyką do starego tła;
  z trzeciego usunięta „wklejona” szachownica zamiast przezroczystości.

## [0.24.2] — 2026-11-15
### Poprawione
- **Kapsle od oranżady**: pociski odbijają się teraz także od sufitu (górnej krawędzi ekranu), nie tylko od ziemi i boków.

## [0.24.1] — 2026-11-15
### Zmienione
- Napis „… WYGRYWA!” na ekranie zwycięstwa jest w kolorze postaci, jak na ekranie wyboru
  (Badziejek żółty, Marewik pomarańczowy, Łysa różowa).

## [0.24.0] — 2026-11-15
### Dodane
- **Muzyka walki z B.R.S.** (autor: Nook). W trakcie rozmowy przed walką muzyka poziomu przycicha,
  a po ostatniej kwestii płynnie przechodzi w motyw bossa. Utwór wczytuje się w tle podczas rozmowy.
- Szew pętli wygładzony mikroprzenikaniem 2 ms (koniec pliku schodził stromo do zera, początek startował z innego poziomu).

## [0.23.1] — 2026-11-15
### Poprawione
- **Energetyk** nie dawał nic, jeśli zebrało się go w trakcie ulta (pasek był wtedy zablokowany).
  Teraz zawsze dodaje +50% ulta.
- **Chomik Tuptuś przy bossie** znikał: kamera w arenie stoi w miejscu, a chomik biegł za plecami gracza,
  poza kadr (i strzelał z ekranu, więc pestki od razu przepadały). Teraz zawsze trzyma się w kadrze
  — jeśli z tyłu nie ma miejsca, staje przed graczem.
- Tuptuś realnie rani B.R.S.: celuje w głowę, gdy jest odsłonięta, pestki przelatują przez opancerzone ramię,
  a trafienie w korpus zadaje 60% obrażeń zamiast 20%.

## [0.23.0] — 2026-11-15
### Dodane
- **Dżingiel game over** (autor: Nook). Muzyka poziomu wycisza się, dżingiel gra raz (ok. 5,5 s);
  po „kontynuuj” muzyka poziomu startuje od nowa.

## [0.22.0] — 2026-11-15
### Dodane
- **Dżingiel zwycięstwa** (autor: Nook) po pokonaniu B.R.S. Muzyka poziomu wycisza się, dżingiel gra raz
  (ok. 8 s), a po powrocie do menu wraca motyw główny.

## [0.21.1] — 2026-11-15
### Zmienione
- Muzyka zapisana w 80 kbps zamiast 96 kbps — gra jest lżejsza o ok. 0,6 MB, pętle bez zmian.

## [0.21.0] — 2026-11-15
### Dodane
- **Muzyka do poziomu „Piwnica”** (autor: Nook, 149 BPM). Gra przez cały poziom, łącznie z walką z B.R.S.;
  z motywu menu przechodzi płynnym przenikaniem.
- Muzyka reaguje na stan gry: w pauzie i na ekranie game over cichnie, po wygranej wycisza się,
  po „kontynuuj” gra dalej bez restartu utworu.
### Zmienione
- Muzyka poziomu wczytuje się dopiero przy wyborze postaci, żeby nie obciążać pamięci na starcie.

## [0.20.0] — 2026-11-15
### Dodane
- **Muzyka!** Pierwszy motyw główny (autor: Nook) gra na ekranie tytułowym i przy wyborze postaci.
  Zapętla się bez przerwy i bez kliku; łagodnie wycisza się przy starcie gry i wraca po powrocie do menu.
- Osobne suwaki **MUZYKA** i **EFEKTY** w menu głównym i w pauzie (w pauzie: góra/dół wybór, lewo/prawo zmiana).
  Oba ustawienia zapamiętują się w przeglądarce.
- Autorzy: dopisana muzyka (Nook).

## [0.19.6] — 2026-11-15
### Poprawione
- Buczenie promienia Łysej grało w nieskończoność, jeśli promień dobił bossa (gra przechodziła do ekranu wygranej, zanim ult się skończył),
  i słychać je było nawet w kolejnej grze inną postacią. Teraz dźwięk ma twardy limit długości promienia i jest wyłączany
  przy śmierci bossa, nowej grze i powrocie do menu.

## [0.19.5] — 2026-11-15
### Poprawione
- **Gra była całkiem niema od v0.19.1**: główny wzmacniacz głośności był przez pomyłkę podłączony sam do siebie zamiast do głośników.
  Teraz podłączony poprawnie; dodatkowo głośność ustawiana bez automatyki parametrów (nowy wzmacniacz przy każdej zmianie,
  efekty skalowane już przy tworzeniu) — działa tak samo w każdej przeglądarce.
- Test: zmierzony realny sygnał wyjściowy przy głośności 10 / 5 / 1 / 0 — maleje zgodnie z suwakiem (w v0.19.4 był zerowy na każdym poziomie).

## [0.19.4] — 2026-11-15
### Poprawione
- Regulacja głośności faktycznie zmienia głośność: suwak zmieniał liczbę, ale wzmacniacz w części przeglądarek zostawał na starej wartości
  (zaplanowana zmiana nie była stosowana) — teraz ustawiany natychmiast.
- Menu główne nie przebudowuje się przy najechaniu myszą — wcześniej kliknięcia w pozycję GŁOŚNOŚĆ (i inne) czasem „ginęły”, a tekst skakał.
- GŁOŚNOŚĆ w menu: klik / tap w lewą połowę ścisza, w prawą podgłaśnia (wcześniej klik tylko podgłaśniał i po 10 przeskakiwał na 0).

## [0.19.3] — 2026-11-15
### Zmienione
- AUTORZY: do podziękowań dopisani Miodkova, Decooo, Barto i Makaronik.

## [0.19.2] — 2026-11-15
### Dodane
- AUTORZY: podziękowania dla społeczności discordowego serwera WUJASOWO, dla Ev i dla wszystkich graczy.

## [0.19.1] — 2026-11-14
### Dodane
- Regulacja głośności 0–10: pozycja GŁOŚNOŚĆ w menu głównym (← / → albo klik) i w pauzie (← / →, z paskiem).
  Wszystkie dźwięki idą przez jeden wzmacniacz; ustawienie zapamiętuje się w przeglądarce.
### Zmienione
- Marewik: obrażenia w ciało bossa z powrotem ×0.2 (było ×0.25 — lekkie przegięcie). Reszta reworku zostaje.

## [0.19.0] — 2026-11-14
### Zmienione — rework Marewika („ciężki czołg”)
- Pociski przebijają wrogów już od broni poz. 1 i mocniej biją w pancerz bossa (ciało ×0.25 zamiast ×0.2).
- Odrzut: trafieni wrogowie cofają się (szczury i robole najmocniej, kanalarz lekko; nigdy do dziury).
- Twardziel: przyjmuje 20% mniej obrażeń.
- Broń poz. 3: ciężkie pociski z małym wybuchem przy każdym trafieniu (rani wrogów obok).
- Ult „No i pyk!”: pstryk obraca w pył wszystkich zwykłych wrogów, beczki i wrogie pociski na ekranie, B.R.S traci 15% życia;
  potem 4 s nietykalności i podwójnych obrażeń (wcześniej tylko 5 s nietykalności i podwójnych obrażeń).
- Obrażenia w bossa (10 s ostrzału): poz. 1 — 30 (Badziejek 26, Łysa 20), poz. 3 — 81 (77 / 79).

## [0.18.0] — 2026-11-14
### Dodane
- Siedem nowych znajdziek z kapsuł i wrogów (ikonki SpriteCook 24×24):
  - **Petardy z Bazaru** — 12 s: każdy pocisk po trafieniu robi mały wybuch (50% obrażeń dla wrogów obok),
  - **Kapsle od Oranżady** — 12 s: pociski raz odbijają się od podłogi i krawędzi ekranu,
  - **Chomik Tuptuś** — 15 s: chomik biega przy nodze i pluje ziarnami w najbliższego wroga (też w bossa),
  - **Kawa z Ekspresu** — 10 s: strzał 2× szybciej,
  - **Nalewka Dziadka** — 5 s: wrogowie, ich pociski i boss zwalniają o połowę (lekki sepiowy filtr),
  - **Łódzkie Pierogi** — 3 pierogi krążą wokół bohatera i łapią po jednym wrogim pocisku (do 15 s),
  - **Smalec Babci** — +1 życie (bardzo rzadki; przy 5 życiach → nadwyżka +10% ulta).
- Aktywne efekty czasowe widoczne w HUD jako ikonki z paskiem pozostałego czasu (miga, gdy się kończy).
### Zmienione
- Nowa tabela losowania znajdziek (dopałka nadal najczęstsza, ~25%).

## [0.17.10] — 2026-11-14
### Zmienione
- Nowy dialog Marewika z B.R.S przed walką („Kto przyszedł? Cukierek albo psikus!” … „Nie mogę, prowadzę.”).

## [0.17.9] — 2026-11-14
### Zmienione
- Kebab Mieszany → **Kebab Miesiany** (tak ma być).

## [0.17.8] — 2026-11-14
### Zmienione
- Nowy dialog Badziejka z B.R.S przed walką („Hihihi-hihi! Ale wyglądasz, kumplu niemyty! xD” … „Ta, ale najpierw dawaj na środek.”).

## [0.17.7] — 2026-11-14
### Poprawione
- Łysa: szara łata między przednią ręką a górą minigunu (resztka szarego tła z generatora animacji uwięziona w zamkniętym obszarze)
  usunięta z animacji idle, biegu, skoku, strzału, trafienia oraz spod brody w celowaniu w górę. Widoczne m.in. na ekranie wyboru i tytułowym.
  Poza zwycięstwa Łysej przebudowana z poprawionej klatki.
### Dodane
- `tools/fixmatte.py` — czyszczenie uwięzionych łat tła w arkuszach animacji.

## [0.17.6] — 2026-11-14
### Zmienione
- Okno dialogu z powrotem na dole ekranu, ale niższe i zaczyna się pod linią podłogi — bohater i B.R.S zostają w pełni widoczni.

## [0.17.5] — 2026-11-14
### Zmienione
- Scenka przed bossem zawsze „twarzą w twarz”: najpierw kamera dojeżdża do areny, B.R.S stoi w pełni w kadrze i patrzy na bohatera,
  a okno dialogu jest u góry ekranu (nad HUD-em), więc obie postacie na ziemi są widoczne.
- Wraca poprzednia poza zwycięstwa Badziejka (selfie z telefonem i V, 8 klatek, flesz) — czytelniej wyglądała jak selfie.

## [0.17.4] — 2026-11-14
### Poprawione
- „Teleport” B.R.S: po skoku lądował bliżej niż pozwalał limit podchodzenia i był natychmiast przestawiany — teraz po prostu przestaje iść dalej, a cel skoku respektuje limit.
- Zawisanie B.R.S w powietrzu: gdy skok przerwała zmiana fazy (zachwianie) albo boss zginął w locie, zostawał nad ziemią — teraz zawsze spada i ląduje.

## [0.17.3] — 2026-11-14
### Zmienione
- Napisy znajdziek i komunikaty bez ciemnego prostokąta — zamiast tego czarny obrys liter i lekki cień, czytelne na każdym tle.

## [0.17.2] — 2026-11-14
### Zmienione
- Czcionka Press Start 2P wbudowana w grę (`assets/fonts/`, licencja OFL) zamiast ładowania z Google Fonts:
  gra wygląda tak samo zawsze, także offline i przy blokadzie Google — nigdy nie spada do zwykłej czcionki systemowej.

## [0.17.1] — 2026-11-14
### Zmienione
- Napisy po podniesieniu znajdźki w dwóch linijkach na półprzezroczystym tle: większa nazwa u góry, pod nią krótko co robi
  (np. „KAMIZELKA” / „-50% OBRAŻEŃ · 4 TRAFIENIA”, „DOPAŁKA” / „BROŃ POZIOM 2”, „FOLIA ALUMINIOWA” / „TARCZA NA 10 S”).
- Latające kapsuły bez złotej poświaty (został mały „?”).

## [0.17.0] — 2026-11-14
### Dodane
- Scenka dialogowa przed walką z B.R.S w stylu starych j-rpg: ramka z portretem, imię, tekst pisany literka po literce z „pikaniem”.
  Osobny dialog dla każdego bohatera. Dalej: Z / X / C / Enter (pierwsze wciśnięcie dokańcza linijkę). Przy ponownym podejściu z checkpointu scenka się nie powtarza.
- B.R.S potrafi się odwrócić — można przebiec pod nim, kiedy wyskakuje w górę (skok z falą uderzeniową), a on obraca się w stronę gracza
  (ramiona, pociski i trafienia działają w obie strony; napis DI.WA zostaje czytelny).
### Zmienione
- B.R.S skraca dystans stopniowo: zaczyna przy prawej stronie areny i z czasem walki podchodzi coraz bliżej (w fazach 2–3 szybciej).
- Walka zaczyna się dopiero po wejściu na arenę (boss i bohater od razu są na ekranie).

## [0.16.0] — 2026-11-14
### Dodane
- Nowa znajdźka **Kebab Mieszany** (+40 HP, jak kanapka).
- Nadwyżka znajdziek nie przepada, tylko zamienia się w mały bonus (+3 zł):
  dopałka przy broni poz. 3 → +20% ulta; magnes / klapeczki, gdy już działają → +10% ulta; jedzenie przy pełnym HP → +10% ulta.
  W trakcie ulta nadwyżka nie ładuje paska (jak wszystko inne).
### Zmienione
- Klapki Kubota → **Klapeczki Wipmeny**, Drugie śniadanie → **Kanapka z Jajcuszkiem** (nowa ikonka z jajkiem).

## [0.15.7] — 2026-11-14
### Poprawione
- Ciszej buczenie plazmowego promienia Łysej (~3× ciszej).
- Usunięta zdublowana platforma przy x≈6000 (dwie nakładały się na siebie).
- Arena bossa: po wejściu na arenę ekran się blokuje (jak w Contrze) — nie da się wycofać pod flagę i grać „na snajpera”.
- B.R.S podchodzi do gracza zamiast stać przy prawej krawędzi i strzelać z daleka.
- Szczury wzywane gwizdkiem gonią gracza; wszystkie szczury odwracają się w stronę gracza, gdy jest blisko (i nadal nie wskakują do dziur).
### Zmienione
- Latające kapsuły z bonusami wyróżnione złotą poświatą i „?” — to znajdźki do zestrzelenia (jak w Contrze), nie bomby.

## [0.15.6] — 2026-11-14
### Zmienione
- Ujednolicone pozy zwycięstwa: wszystkie trzy robione na klatce idle z gry (sylwetka piksel w piksel ta sama, zmienia się tylko przednia ręka i mimika, 4 klatki, bez przeskoku):
  - Badziejek — wyciąga telefon przed twarz do selfie (szeroki uśmiech bez zmian), błysk flesza,
  - Marewik — filiżanka przy ustach, oczy przymknięte z błogości,
  - Łysa — środkowy palec i wredny uśmieszek (bez zmian).
- Mniejszy błysk flesza na ekranie wygranej.
- Skrypty póz przeniesione do `tools/victory/`.

## [0.15.5] — 2026-11-14
### Zmienione
- Poza Łysej zrobiona „chirurgicznie” na klatce idle z gry: głowa, ciało, nogi i minigun są piksel w piksel te same,
  zmienia się tylko przednia ręka (środkowy palec) i mimika — wredny uśmieszek z kącikiem ust do góry i przymrużone oko jak na portrecie.
  4 klatki (lekkie dźgnięcie palcem), idealnie w miejscu postaci, bez przeskoku sylwetki.
- Poza na przycisk (V/T/LB/☺) skrócona do ~0,7 s dla wszystkich.
### Dodane
- `tools/lysa_victory_pose.py` — skrypt generujący tę pozę z klatki idle.

## [0.15.4] — 2026-11-14
### Zmienione
- Nowa poza zwycięstwa Łysej: bokiem jak w grze, złośliwy uśmiech i środkowy palec.
  Animacja złożona w kodzie z jednej klatki (dźgnięcie palcem + trzęsienie ze śmiechu), więc twarz jest w 100% stała.
### Usunięte
- Buziak z serduszkiem.

## [0.15.3] — 2026-11-14
### Poprawione
- Poza zwycięstwa Łysej: blokada twarzy — oczy, mrugnięcie i fryzura są identyczne we wszystkich klatkach (wcześniej „pływały”); dłoń z buziakiem zostaje z animacji.
### Dodane
- `tools/facelock.py` — narzędzie do blokady twarzy w arkuszach animacji.

## [0.15.2] — 2026-11-14
### Zmienione
- Poza zwycięstwa Łysej: odwraca się przodem do ekranu i puszcza buziaka z mrugnięciem (poprawione oczy);
  serduszko rysowane w kodzie wylatuje z dłoni i odlatuje w górę.

## [0.15.1] — 2026-11-14
### Zmienione
- Pozy zwycięstwa przerobione na bazie sprite'ów z gry (zamiast osobno generowanych postaci):
  te same proporcje, wielkość pikseli i obrys co reszta animacji. Marewik nie jest już rozciągnięty wszerz, Łysa wygląda jak Łysa.

## [0.15.0] — 2026-11-14
### Dodane
- Osobny przycisk pozy zwycięstwa w trakcie gry („szpan”): **V / T** na klawiaturze, **LB / Select** na padzie, **☺** na ekranie dotykowym.
  Działa na ziemi; jedna pętla animacji (~1 s), przerywana ruchem, skokiem, strzałem, ultem lub trafieniem. Opisane w menu STEROWANIE.

## [0.14.0] — 2026-11-14
### Dodane
- Pozy zwycięstwa (animowane, 8 klatek) na nowym ekranie wygranej z reflektorem:
  - Badziejek — selfie z „V” i wywalonym językiem, z błyskiem flesza (nawiązanie do ulta „Flesz na mordę!”),
  - Marewik — elegancko sączy kawkę z porcelanowej filiżanki z odgiętym małym palcem,
  - Łysa — puszcza buziaka do kamery z mrugnięciem, serduszko odlatuje.

## [0.13.1] — 2026-11-14
### Poprawione
- Szczury (rzut na gracza) i beczki (podskok) nie skaczą już, jeśli lot skończyłby się w przepaści — wcześniej wpadały do dziur, gdy gracz stał po drugiej stronie.

## [0.13.0] — 2026-11-14
### Dodane
- Nowy ult Łysej — **plazmowy promień**: 4 s ciągłego promienia przez cały ekran (można się obracać, nie można chodzić).
  Przebija wszystko, kasuje wrogie pociski, Łysa w tym czasie nietykalna.
  Balans: ~40 HP bossa (25% — tyle co granat Badziejka), ramionom ~36 HP (samo nie rozwala ramienia), zwykłych wrogów topi.
### Zmienione
- Wolniejsze ładowanie ulta na bossie: ~60–70 s ostrzału na broni poz. 1, ~25–28 s na poz. 3 (wcześniej ~11 s → ult prawie non stop).
  W walce z bossem pasek dodatkowo ładuje się powoli sam (0,5%/s).
### Usunięte
- Stary ult Łysej (szybszy ogień + broń poz. 3), który dublował dopałkę.

## [0.12.9] — 2026-11-14
### Poprawione
- „Nieskończony” ult Łysej: w trakcie działania ulta pasek ULT już się nie ładuje.
- Ładowanie ulta na bossie liczone od zadanych obrażeń, a nie od liczby trafień — wcześniej postacie z wieloma pociskami (Łysa, Badziejek) ładowały się dużo szybciej niż Marewik.
  Teraz tempo zależy od siły ognia (poz. 1: ~30 s ostrzału, poz. 3: ~11 s).
- Zniszczenie ramienia bossa daje ult tylko raz (przez obrażenia), bez dodatkowego bonusu.

## [0.12.8] — 2026-11-14
### Poprawione
- Ściana tła kończyła się 6 px nad podłogą (widać było czarną szczelinę, zwłaszcza nad dziurami) — dodany kamienny cokół domykający ścianę do linii podłogi.

## [0.12.7] — 2026-11-14
### Zmienione
- Monety leżą nieruchomo (bez kołysania), także te wypadające z wrogów po wylądowaniu.

## [0.12.6] — 2026-11-14
### Dodane
- Liczby obrażeń przy bossie (sumowane w serii): różowe = ciało, żółte = głowa, pomarańczowe = ramię.
- Paski HP bossa i ramion z białym „śladem” ubytku, bez zaokrąglania do pełnych pikseli.
### Poprawione
- Wrażenie, że część trafień nie zadaje obrażeń (Marewik bez ulepszeń: 0.4 HP na trafienie w ciało przesuwało pasek co 2–3 strzały).

## [0.12.5] — 2026-11-14
### Poprawione
- Marewik, broń poz. 3: wcześniej dawała tylko przebijanie, które w praktyce nic nie zmieniało (poz. 3 = poz. 2), a przy bossie pocisk przebijający „zużywał się” na ramieniu i nie trafiał w ciało.
### Zmienione
- Marewik poz. 3: ciężkie pociski przebijające (+1.2 obrażeń, większe, z pomarańczową smugą); przebijają ramię bossa i trafiają dalej w ciało.

## [0.12.4] — 2026-11-14
### Poprawione
- Agent B.R.S nie dostawał obrażeń w trakcie chodzenia i dymków — „niewidzialna ściana”:
  - opancerzone ramiona pochłaniały pociski lecące w nogi i tułów; teraz pociski przelatują przez ramię w spoczynku i trafiają w ciało, a ramię da się ranić tylko podczas ataku / świecącego stawu;
  - hitbox ciała obejmował tylko dolne 128 px, więc strzały z górnej platformy (szczególnie Marewika, który trzyma karabin wysoko) przelatywały nad nim; teraz obejmuje całą postać (głowa ×3 nadal tylko przy gwizdku i zachwianiu).

## [0.12.3] — 2026-11-14
### Poprawione
- Krawędzie dziur: klinowate, „szarpane” kafle (wyglądały jak błąd, bo pod nimi zaczynała się pełna ściana) zastąpione czystą pionową krawędzią urwiska.

## [0.12.2] — 2026-11-14
### Zmienione
- Dziury w podłodze czytelniejsze: ciemna przepaść, ściany skały, falujący ślim z bąblami na dnie, kapanie z krawędzi (testerzy brali je za błąd grafiki).

## [0.12.1] — 2026-11-14
### Zmienione
- Ekran wyboru: nagłówek „SELEKT YOUR WUJAS OR CIOTKA” zamiast „WYBIERZ BOHATERA” (sugestia testerów).

## [0.12.0] — 2026-11
### Zmienione
- Agent B.R.S mocniejszy i dłuższa walka (~60–90 s), bez robienia z tego Dark Soulsów.
- Fazy bossa: zachwianie przy 2/3 i 1/3 HP z dymkami pilota, skok z falami uderzeniowymi,
  faza 3 — szał i szczury wzywane gwizdkiem.
- Ciało bossa otrzymuje ×0.2 obrażeń, głowa ×3 w trakcie gwizdania i zachwiania.

## [0.11.0] — 2026-11
### Zmienione
- Robole strzelają od razu, gdy gracz pojawi się na ekranie, i częściej (cd 90).
- Mechaniczne ramiona bossa twardsze: opancerzone poza atakiem + okno podatności ze świecącym stawem.
### Usunięte
- Czerwony baner bossa (słaba czytelność) — zastąpiony zwykłym komunikatem.

## [0.10.0] — 2026-11
### Zmienione
- Nowy ekran tytułowy: logo zostaje, złota trójka maszeruje przez Piwnicę (paralaksa).
- Numer wersji w prawym dolnym rogu ekranu tytułowego.

## Przed numeracją (prototypy)
- Nowy, spójny styl bohaterów (SpriteCook Pixel Engine): Badziejek (przygarbiony, uśmiech à la Joker/Junkrat),
  Marewik (umięśniony, krótkie włosy), Łysa (chłopczyca z grzywką, minigun oburącz).
- Animacje: idle, bieg, skok, strzał, bieg ze skosem w górę/dół, trafienie, śmierć + czaszka w dymku.
- Pociski per postać, znajdźki (dopałka, kamizelka, folia, złotówka, drugie śniadanie, energetyk, magnes, klapki, kapsuła).
- Ekran wyboru bohatera z portretami i animowanym idle.
- Ulty z komiksowymi przerywnikami (granat Badziejka, mrugnięcie i pstryk Marewika, furia Łysej).
- Wrogowie Piwnicy: szczur, robol, beczka, kanalarz (moździerz) — telegrafowanie strzałów,
  celowanie w gracza na platformach.
- Długi poziom Piwnica (7500 px), dziury, platformy, checkpointy, kontynuacja po GAME OVER.
- HP 100 + 3 życia, kamizelka, mikroeksplozje pocisków, cienie kontaktowe, sterowanie dotykowe i pad.
- Arena bossa z platformami, Agent B.R.S z animacjami (chód, strzał, gwizdek, śmierć) i mechanicznymi ramionami.

[Unreleased]: ../../compare/v0.52.12...HEAD
[0.52.12]: ../../releases/tag/v0.52.12
[0.52.11]: ../../releases/tag/v0.52.11
[0.52.10]: ../../releases/tag/v0.52.10
[0.52.9]: ../../releases/tag/v0.52.9
[0.52.8]: ../../releases/tag/v0.52.8
[0.52.7]: ../../releases/tag/v0.52.7
[0.52.6]: ../../releases/tag/v0.52.6
[0.52.5]: ../../releases/tag/v0.52.5
[0.52.4]: ../../releases/tag/v0.52.4
[0.52.3]: ../../releases/tag/v0.52.3
[0.52.2]: ../../releases/tag/v0.52.2
[0.52.1]: ../../releases/tag/v0.52.1
[0.52.0]: ../../releases/tag/v0.52.0
[0.51.9]: ../../releases/tag/v0.51.9
[0.51.8]: ../../releases/tag/v0.51.8
[0.51.7]: ../../releases/tag/v0.51.7
[0.51.6]: ../../releases/tag/v0.51.6
[0.51.5]: ../../releases/tag/v0.51.5
[0.51.4]: ../../releases/tag/v0.51.4
[0.51.3]: ../../releases/tag/v0.51.3
[0.51.2]: ../../releases/tag/v0.51.2
[0.51.1]: ../../releases/tag/v0.51.1
[0.51.0]: ../../releases/tag/v0.51.0
[0.50.0]: ../../releases/tag/v0.50.0
[0.49.7]: ../../releases/tag/v0.49.7
[0.49.6]: ../../releases/tag/v0.49.6
[0.49.5]: ../../releases/tag/v0.49.5
[0.49.4]: ../../releases/tag/v0.49.4
[0.49.3]: ../../releases/tag/v0.49.3
[0.49.2]: ../../releases/tag/v0.49.2
[0.49.1]: ../../releases/tag/v0.49.1
[0.49.0]: ../../releases/tag/v0.49.0
[0.48.0]: ../../releases/tag/v0.48.0
[0.47.1]: ../../releases/tag/v0.47.1
[0.47.0]: ../../releases/tag/v0.47.0
[0.46.3]: ../../releases/tag/v0.46.3
[0.46.2]: ../../releases/tag/v0.46.2
[0.46.1]: ../../releases/tag/v0.46.1
[0.46.0]: ../../releases/tag/v0.46.0
[0.45.7]: ../../releases/tag/v0.45.7
[0.45.6]: ../../releases/tag/v0.45.6
[0.45.5]: ../../releases/tag/v0.45.5
[0.45.4]: ../../releases/tag/v0.45.4
[0.45.3]: ../../releases/tag/v0.45.3
[0.45.2]: ../../releases/tag/v0.45.2
[0.45.1]: ../../releases/tag/v0.45.1
[0.45.0]: ../../releases/tag/v0.45.0
[0.44.1]: ../../releases/tag/v0.44.1
[0.44.0]: ../../releases/tag/v0.44.0
[0.43.0]: ../../releases/tag/v0.43.0
[0.42.4]: ../../releases/tag/v0.42.4
[0.42.3]: ../../releases/tag/v0.42.3
[0.42.2]: ../../releases/tag/v0.42.2
[0.42.1]: ../../releases/tag/v0.42.1
[0.42.0]: ../../releases/tag/v0.42.0
[0.41.5]: ../../releases/tag/v0.41.5
[0.41.4]: ../../releases/tag/v0.41.4
[0.41.3]: ../../releases/tag/v0.41.3
[0.41.2]: ../../releases/tag/v0.41.2
[0.41.1]: ../../releases/tag/v0.41.1
[0.41.0]: ../../releases/tag/v0.41.0
[0.40.0]: ../../releases/tag/v0.40.0
[0.39.1]: ../../releases/tag/v0.39.1
[0.39.0]: ../../releases/tag/v0.39.0
[0.38.1]: ../../releases/tag/v0.38.1
[0.38.0]: ../../releases/tag/v0.38.0
[0.37.1]: ../../releases/tag/v0.37.1
[0.37.0]: ../../releases/tag/v0.37.0
[0.37.0]: ../../releases/tag/v0.37.0
[0.36.3]: ../../releases/tag/v0.36.3
[0.36.2]: ../../releases/tag/v0.36.2
[0.36.1]: ../../releases/tag/v0.36.1
[0.36.0]: ../../releases/tag/v0.36.0
[0.35.1]: ../../releases/tag/v0.35.1
[0.35.0]: ../../releases/tag/v0.35.0
[0.34.0]: ../../releases/tag/v0.34.0
[0.33.1]: ../../releases/tag/v0.33.1
[0.33.0]: ../../releases/tag/v0.33.0
[0.32.1]: ../../releases/tag/v0.32.1
[0.32.0]: ../../releases/tag/v0.32.0
[0.31.0]: ../../releases/tag/v0.31.0
[0.30.2]: ../../releases/tag/v0.30.2
[0.30.1]: ../../releases/tag/v0.30.1
[0.30.0]: ../../releases/tag/v0.30.0
[0.29.3]: ../../releases/tag/v0.29.3
[0.29.2]: ../../releases/tag/v0.29.2
[0.29.1]: ../../releases/tag/v0.29.1
[0.29.0]: ../../releases/tag/v0.29.0
[0.28.3]: ../../releases/tag/v0.28.3
[0.28.2]: ../../releases/tag/v0.28.2
[0.28.1]: ../../releases/tag/v0.28.1
[0.28.0]: ../../releases/tag/v0.28.0
[0.27.2]: ../../releases/tag/v0.27.2
[0.27.1]: ../../releases/tag/v0.27.1
[0.27.0]: ../../releases/tag/v0.27.0
[0.26.5]: ../../releases/tag/v0.26.5
[0.26.4]: ../../releases/tag/v0.26.4
[0.26.3]: ../../releases/tag/v0.26.3
[0.26.2]: ../../releases/tag/v0.26.2
[0.26.1]: ../../releases/tag/v0.26.1
[0.26.0]: ../../releases/tag/v0.26.0
[0.25.0]: ../../releases/tag/v0.25.0
[0.24.2]: ../../releases/tag/v0.24.2
[0.24.1]: ../../releases/tag/v0.24.1
[0.24.0]: ../../releases/tag/v0.24.0
[0.23.1]: ../../releases/tag/v0.23.1
[0.23.0]: ../../releases/tag/v0.23.0
[0.22.0]: ../../releases/tag/v0.22.0
[0.21.1]: ../../releases/tag/v0.21.1
[0.21.0]: ../../releases/tag/v0.21.0
[0.20.0]: ../../releases/tag/v0.20.0
[0.19.6]: ../../releases/tag/v0.19.6
[0.19.5]: ../../releases/tag/v0.19.5
[0.19.4]: ../../releases/tag/v0.19.4
[0.19.3]: ../../releases/tag/v0.19.3
[0.19.2]: ../../releases/tag/v0.19.2
[0.19.1]: ../../releases/tag/v0.19.1
[0.19.0]: ../../releases/tag/v0.19.0
[0.18.0]: ../../releases/tag/v0.18.0
[0.17.10]: ../../releases/tag/v0.17.10
[0.17.9]: ../../releases/tag/v0.17.9
[0.17.8]: ../../releases/tag/v0.17.8
[0.17.7]: ../../releases/tag/v0.17.7
[0.17.6]: ../../releases/tag/v0.17.6
[0.17.5]: ../../releases/tag/v0.17.5
[0.17.4]: ../../releases/tag/v0.17.4
[0.17.3]: ../../releases/tag/v0.17.3
[0.17.2]: ../../releases/tag/v0.17.2
[0.17.1]: ../../releases/tag/v0.17.1
[0.17.0]: ../../releases/tag/v0.17.0
[0.16.0]: ../../releases/tag/v0.16.0
[0.15.7]: ../../releases/tag/v0.15.7
[0.15.6]: ../../releases/tag/v0.15.6
[0.15.5]: ../../releases/tag/v0.15.5
[0.15.4]: ../../releases/tag/v0.15.4
[0.15.3]: ../../releases/tag/v0.15.3
[0.15.2]: ../../releases/tag/v0.15.2
[0.15.1]: ../../releases/tag/v0.15.1
[0.15.0]: ../../releases/tag/v0.15.0
[0.14.0]: ../../releases/tag/v0.14.0
[0.13.1]: ../../releases/tag/v0.13.1
[0.13.0]: ../../releases/tag/v0.13.0
[0.12.9]: ../../releases/tag/v0.12.9
[0.12.8]: ../../releases/tag/v0.12.8
[0.12.7]: ../../releases/tag/v0.12.7
[0.12.6]: ../../releases/tag/v0.12.6
[0.12.5]: ../../releases/tag/v0.12.5
[0.12.4]: ../../releases/tag/v0.12.4
[0.12.3]: ../../releases/tag/v0.12.3
[0.12.2]: ../../releases/tag/v0.12.2
[0.12.1]: ../../releases/tag/v0.12.1
[0.12.0]: ../../releases/tag/v0.12.0
