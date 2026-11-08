import { Injectable, computed, signal } from '@angular/core';
import { Stan, KLUCZ, domyslnyStan, MATERIALY } from './dane';
import { odczytajZapis } from './zapis';
@Injectable({providedIn:'root'})
export class PamiecService {
 readonly stan=signal<Stan>(domyslnyStan());
 readonly komunikat=signal('');
 readonly liczba=computed(()=>this.stan().ulubione.length);
 constructor(){this.wczytaj();}
 wczytaj():void {
  // TODO: odczyt własnego klucza i odtworzenie stanu; błąd nie zatrzymuje aplikacji.
 }
 zapisz():void {
  // TODO: JSON.stringify i setItem; pokaż powodzenie albo błąd.
 }
 ustawMotyw(motyw:'jasny'|'ciemny'):void {this.stan.update(s=>({...s,motyw}));this.zapisz();}
 przelacz(id:number):void {
  if(!MATERIALY.some(m=>m.id===id)) return;
  this.stan.update(s=>({...s,ulubione:s.ulubione.includes(id)?s.ulubione.filter(x=>x!==id):[...s.ulubione,id]}));
  this.zapisz();
 }
 reset():void {
  this.stan.set(domyslnyStan());
  // TODO: usuń wyłącznie własny klucz i poinformuj użytkownika o wyniku.
 }
}
