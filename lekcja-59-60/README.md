# Angular: aplikacja, która pamięta. localStorage

Przed zadaniami: 10 minut informacji zwrotnej po próbie. Zadania 1–3: 75 minut. Podsumowanie: 5 minut. Razem 90 minut. Zadanie 4 jest rozszerzeniem, zadanie 5 pracą domową. Uruchom przygotowany projekt przez npm install i npx ng serve. Pracujemy na lokalnym serwerze, a nie przez otwieranie pliku HTML z dysku. Nie dodajemy nowych bibliotek.

## Zadanie 1. Preferencja, która przetrwa odświeżenie | 15 minut

Nauczyciel pokazuje `getItem()` i `setItem()`. Do projektu skopiuj `startery/zadanie1/src`.

1. Odczytaj klucz inf04-duzy-tekst; brak klucza oznacza zwykły rozmiar.
2. Przycisk zmienia rozmiar nagłówka i zapisuje napis tak albo nie.
3. Odśwież stronę. Wybrany rozmiar ma zostać odtworzony.
4. Obsłuż niedostępność odczytu lub zapisu komunikatem. Wtedy aplikacja nadal działa w pamięci.

## Zadanie 2. Biblioteczka ulubionych i zapis stanu w serwisie | 45 minut

Skopiuj `startery/zadanie2/src` do projektu. Widok, dane i zmiany stanu w pamięci są przygotowane; dopisujesz trwałość danych.

1. Uruchom aplikację i sprawdź wybór wyglądu oraz przełączanie ulubionych. Odczyt i zapis są jeszcze puste.
2. Zaimplementuj `odczytajZapis(tekst)`. Dla null zwraca domyślny stan. Pozostały tekst odczytaj przez JSON.parse, sprawdź motyw i tablicę ID z katalogu. Uszkodzony zapis daje domyślny stan i komunikat.
3. W `wczytaj()` odczytaj własny KLUCZ i ustaw wynik. Najpierw odtwarzamy stan; nie zapisujemy pustej listy przed odczytem.
4. W `zapisz()` użyj JSON.stringify i setItem. Sprawdź, że zapis jest wywoływany po zmianie motywu lub ulubionych. Obsłuż błąd i wyjaśnij, że wtedy stan pozostaje tylko do odświeżenia.
5. `reset()` usuwa wyłącznie własny klucz przez removeItem. Nie używaj clear().
6. Dopisz komentarz dokumentacyjny nad odczytem. Sprawdź stany wymienione w zadaniu 3.

<details><summary>Utknąłeś? Wskazówka</summary>
Najpierw zapisz jeden motyw i obejrzyj tekst w narzędziach przeglądarki. Potem dodaj tablicę. Odczyt i zapis sprawdzaj osobno.
</details>

## Zadanie 3. Sprawdzenie zapisu i odporności aplikacji | 15 minut

1. Wykonaj próby z `sprawdzenie.md`: pierwszy start, zapis i odświeżenie, uszkodzony JSON, błędny model i reset.
2. W narzędziach przeglądarki zmień wartość wyłącznie klucza tej aplikacji. Nie kasuj danych innych stron.
3. Pokaż próbę, w której błąd danych nie zatrzymuje widoku. Wyjaśnij, co jest przechowywane w pamięci aplikacji, a co w localStorage.

Wolniejsze tempo: dokończ jeden motyw i poprawny zapis listy. Nauczyciel pomaga sprawdzić obsługę uszkodzonego zapisu.

## Zadanie 4. Własny dodatek, dla chętnych

Dodaj zapamiętany filtr Tylko ulubione albo własny wariant wyglądu. Najpierw opisz oczekiwany efekt w komentarzu. Po zmianie sprawdź stary zapis, nowy zapis i reset.

## Zadanie 5. Domowe: przegląd zapisu ulubionych

Otwórz po uruchomieniu Angulara `/domowe/index.html` i konsolę. Plik `public/domowe/review.js` zawiera trzy błędy: odczyt, zapis i reset.

1. Brak lub uszkodzony zapis ma dawać pustą listę bez przerwania programu.
2. Dodanie 101, 202 i ponownie 101 daje [101,202], także po odświeżeniu.
3. Reset usuwa zapis aplikacji. Nie narusza innych kluczy.
4. Napraw trzy miejsca i dodaj nad poprawkami komentarze CODE REVIEW z przyczyną błędu.

To ćwiczenie poza blokiem 90 minut; bez nowego obowiązkowego zaliczenia.
