import { scryptSync, timingSafeEqual } from 'node:crypto';

// Narzędzie dostarczone przez nauczyciela. Ćwiczymy sesję, nie kryptografię.
const sol = 'inf04-konto-cwiczebne-2026';
const skrot = scryptSync('Pracownia!12', sol, 32);

/** Weryfikuje wyłącznie przygotowane konto ćwiczebne; zwraca dane bez hasła. */
export function sprawdzKonto(login, haslo) {
  if (typeof login !== 'string' || typeof haslo !== 'string' || haslo.length > 100) return null;
  if (login !== 'uczen') return null;
  const kandydat = scryptSync(haslo, sol, skrot.length);
  return timingSafeEqual(kandydat, skrot) ? { login: 'uczen', nazwa: 'Konto ucznia' } : null;
}
