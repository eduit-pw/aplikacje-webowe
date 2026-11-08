export interface Material { id:number; tytul:string; adres:string }
export const MATERIALY:Material[]=[
 {id:101,tytul:'JavaScript',adres:'https://developer.mozilla.org/en-US/docs/Web/JavaScript'},
 {id:202,tytul:'TypeScript',adres:'https://www.typescriptlang.org/docs/handbook/'},
 {id:303,tytul:'Angular',adres:'https://angular.dev/guide/templates'}
];
export interface Stan { motyw:'jasny'|'ciemny'; ulubione:number[] }
export interface WynikOdczytu { stan:Stan; komunikat:string }
export const KLUCZ='inf04-materialy-v1';
export function domyslnyStan():Stan {return {motyw:'jasny',ulubione:[]};}
