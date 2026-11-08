import { Component } from '@angular/core';
enum Status { Nowe='nowe', WPracy='w-pracy', Gotowe='gotowe' }
@Component({selector:'app-root',standalone:true,template:`<h1>Status zlecenia</h1><!-- TODO: przyciski, @switch, kolor obramowania -->`,styles:[`section{border:3px solid;padding:1rem}`]})
export class App {
 readonly Status=Status;
 status=Status.Nowe;
 // TODO: metoda dobierająca kolor.
}
