# Express: ciasteczka, sesja i kontrola dostępu

W folderze lekcji: npm install, potem node nazwa.js. Używamy ESM (import/export). Przed uruchomieniem kolejnego serwera zatrzymaj poprzedni przez Ctrl+C.

Wykonaj zadania 1-4. Zadanie 5 to własne ulepszenie dla chętnych, a zadanie 6 jest domowe. Rozwiązuj kolejne punkty i sprawdzaj działanie na bieżąco. Opis testów oddajesz w testy.md tylko przy zadaniu 4.

Środowisko: Node.js 24.x. Pliki `.js` korzystają z `import`/`export`; najbliższy `package.json` ma `"type": "module"`. Katalog bieżącego pliku to `import.meta.dirname`, a katalog terminala to `process.cwd()`. Uruchomienie: `node nazwa.js`.

## Zadanie 1. Preferencja wyglądu w cookie | 15 minut, prowadzone

**Pliki:** [zadanie1.js](zadanie1.js).

**Polecenie:**

1. Utwórz `zadanie1.js`. `POST /api/motyw/ciemny` i `POST /api/motyw/jasny` zapisują cookie `motyw` z wybraną wartością na 15 minut.
2. Stosuj `httpOnly: true`, `sameSite: 'lax'`, `secure: false` w lokalnym HTTP i `path: '/'`. `GET /api/motyw` zwraca `{"motyw":"jasny"}`, jeżeli cookie nie ma, a w pozostałych przypadkach aktualną dopuszczalną wartość.
3. `POST /api/motyw/usun` usuwa cookie i zwraca `{"motyw":"jasny"}`. Niepoprawny motyw daje 400.
4. Inne adresy dają 404.

**Oczekiwany wynik - przykład:** Po POST /api/motyw/ciemny kolejne GET pokazuje ciemny; po usunięciu jasny.

**Sprawdź również:** Sprawdź świeżego klienta, oba motywy, usunięcie oraz niepoprawny motyw.

## Zadanie 2. Licznik wejść w sesji | 18 minut, wspólne

**Pliki:** [zadanie2.js](zadanie2.js).

**Polecenie:**

1. Utwórz `zadanie2.js` z middleware `express-session`. `GET /api/licznik` zwiększa licznik bieżącej sesji o 1 i zwraca `{"wejscia":N}`.
2. `POST /api/reset` niszczy bieżącą sesję, usuwa cookie z identyfikatorem i zwraca `{"wyzerowano":true}`. Klient A i klient B mają niezależne liczniki.
3. Dla pierwszego żądania każdego klienta wynik wynosi 1. Pozostałe adresy: 404 JSON.
4. Ustaw `resave: false`, `saveUninitialized: false`, cookie na 15 minut oraz flagi cookie jak w zadaniu 1.

**Oczekiwany wynik - przykład:** Klient A:1,2; klient B:1; po resecie klient A znów zaczyna od 1.

**Sprawdź również:** Użyj osobnych profili lub plików cookies. Sprawdź opcje cookie i reset.

## Zadanie 3. Panel pracowni dostępny po zalogowaniu | 25 minut

**Pliki:** [zadanie3.js](zadanie3.js), [konto.js](konto.js).

**Dane startowe:** `konto.js` udostępnia gotową funkcję `sprawdzKonto(login, haslo)`. Konto ćwiczebne: login `uczen`, hasło `Pracownia!12`. Funkcja zwraca dane konta bez hasła albo null. Jej implementacja jest dostarczonym narzędziem; celem zadania jest sesja i kontrola dostępu.

1. Uruchom starter `zadanie3.js`. Przed logowaniem `GET /api/panel` ma zwracać 401 i `Zaloguj się`.
2. Dodaj middleware `wymagajSesji`. Sprawdza `req.session.uzytkownik`; przy obecnym koncie przekazuje sterowanie przez next().
3. Dodaj `POST /api/logowanie`. Odczytaj login i hasło z JSON. Niepoprawne dane: 401. Nie zapisuj hasła w sesji.
4. Po poprawnej weryfikacji wywołaj `req.session.regenerate()`. W callbacku zapisz konto i dopiero wtedy zwróć odpowiedź. Nauczyciel pokazuje ten fragment przed pracą samodzielną.
5. `GET /api/panel` po poprawnym logowaniu zwraca nazwę konta i komunikat. Podepnij middleware do tej trasy.
6. `POST /api/wylogowanie` niszczy sesję i usuwa cookie `sid_panel`. Kolejne wejście do panelu daje 401.
7. Sprawdź klientów A i B z osobnymi plikami cookies: zalogowanie A nie daje dostępu B. Sprawdź też błędne hasło i niepoprawny JSON.

**Wynik:** przed logowaniem 401; po poprawnym logowaniu 200; po wylogowaniu ponownie 401. Dane konta nie zawierają hasła.

Wolniejsze tempo: najpierw uruchom tylko logowanie i panel, potem dodaj wylogowanie. W środowisku ćwiczebnym używamy lokalnego magazynu sesji. Kompletny system produkcyjny wymaga dalszych zabezpieczeń i konfiguracji.

## Zadanie 4. Diagnoza: Wspólny licznik wszystkich użytkowników | 15 minut, diagnoza

**Pliki:** [naprawa.js](naprawa.js).

**Polecenie:**

1. Przeanalizuj globalne `let wizyty = 0` oraz handler zwiększający tę zmienną. Wymaganie: licznik osobny dla sesji.
2. Sprawdź dwa osobne profile przeglądarki, naprawia kod i wyjaśnia, dlaczego drugi klient nie zaczyna od 3. Nie używaj dwóch kart tego samego profilu jako testu dwóch sesji.

**Oczekiwany wynik - przykład:** Po poprawce A=1,A=2,B=1.

**Sprawdź również:** Testuj dwa niezależne profile, a nie dwie karty tego samego profilu.

W testy.md zapisz trzy próby: typową, graniczną i własną, z oczekiwaniem i rzeczywistym wynikiem. Dodaj krótką diagnozę.

## Zadanie 5. Własne ulepszenie: licznik wizyt w panelu

1. Po zalogowaniu zliczaj wejścia do panelu w bieżącej sesji.
2. W odpowiedzi dodaj pole `wizyty`. Klienci A i B mają osobne liczniki.
3. Wylogowanie i ponowne logowanie rozpoczyna nowy licznik. Możesz zamiast tego zaproponować własne ulepszenie i sprawdzić, czy ochrona panelu nadal działa.

## Zadanie 6. Zadanie domowe: Prywatny licznik odwiedzin

**Pliki:** [domowe/review.js](domowe/review.js).

**Cel naprawy:** GET /licznik ma zwracać kolejną liczbę wizyt w danej sesji. Klient A widzi 1,2; niezależny klient B zaczyna od 1.

**Polecenie:**

1. Uruchom lub skompiluj błędną wersję i porównaj jej zachowanie z wymaganiami.
2. Znajdź i popraw trzy usterki. Zachowaj poznane mechanizmy i wymagane zachowanie.
3. Nad każdą poprawką dodaj komentarz CODE REVIEW wyjaśniający przyczynę błędu. W HTML użyj komentarza HTML, a w JS lub TS komentarza //.
4. Sprawdź: Niezależne klienty A i B, A=1,A=2,B=1. Oddaj poprawiony kod i przygotuj krótkie wyjaśnienie jednej poprawki.
