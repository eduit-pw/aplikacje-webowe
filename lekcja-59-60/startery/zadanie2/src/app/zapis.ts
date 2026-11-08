import { WynikOdczytu, domyslnyStan } from './dane';
export function odczytajZapis(tekst:string|null):WynikOdczytu {
 // TODO: null -> stan domyślny. Potem JSON.parse, sprawdzenie modelu i obsługa błędu.
 return {stan:domyslnyStan(),komunikat:''};
}
