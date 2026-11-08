const KLUCZ = 'inf04-domowe-ulubione';
const DOZWOLONE = [101, 202, 303];

// Wersja po przeglądzie ma zwracać tablicę także bez zapisu i po uszkodzeniu danych.
export function odczytaj() {
  const tekst = localStorage.getItem(KLUCZ);
  return JSON.parse(tekst);
}

// Wywołanie z tym samym ID nie powinno dublować wpisu.
export function dodaj(id) {
  if (!DOZWOLONE.includes(id)) return;
  const lista = odczytaj() ?? [];
  if (!lista.includes(id)) lista.push(id);
  localStorage.setItem(KLUCZ, lista);
}

// Reset dotyczy wyłącznie danych tej aplikacji.
export function reset() {
  localStorage.removeItem('ulubione');
}

// Testy wykonuj przyciskami strony, a odczyt kontroluj w konsoli.
// A: brak zapisu ma dawać [].
// B: dodaj(101), dodaj(202), dodaj(101) -> [101,202].
// C: odświeżenie zachowuje listę; reset ją usuwa.
// D: błędny JSON nie powinien przerwać programu.
console.log('Stan początkowy:', odczytaj());
