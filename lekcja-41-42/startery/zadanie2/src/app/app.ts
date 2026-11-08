import { Component } from '@angular/core';
@Component({selector:'app-root',standalone:true,template:`<h1>Produkty</h1><!-- TODO: tabela, @for i wiązanie klasy -->`,styles:[`.promocja{background:#fff3cd}`]})
export class App {
 produkty=[{id:11,nazwa:'Notes',cena:12,promocja:false},{id:22,nazwa:'Długopis',cena:5,promocja:true}];
 // TODO: usuwanie po trwałym ID.
}
