import express from 'express';
import session from 'express-session';
import { sprawdzKonto } from './konto.js';
const app = express();
app.use(express.json());
app.use(session({name:'sid_panel',secret:'lokalne-cwiczenie-panelu-inf04-zmien-poza-pracownia',
  resave:false,saveUninitialized:false,
  cookie:{httpOnly:true,sameSite:'lax',secure:false,maxAge:15*60*1000}}));

// - [ ] A: wymagajSesji: brak konta -> 401, obecne konto -> next().
// - [ ] B: logowanie z użyciem sprawdzKonto; po sukcesie regenerate i zapis konta.
// - [ ] C: panel, wylogowanie i sprawdzenie dwóch niezależnych klientów.
// Nauczyciel pokazuje zapis sesji wewnątrz callbacka regenerate.
app.use((req,res)=>res.status(404).json({blad:'Brak trasy'}));
app.use((blad,req,res,next)=>{
  if(res.headersSent) return next(blad);
  res.status(blad.type==='entity.parse.failed'?400:500).json({blad:'Błąd żądania'});
});
app.listen(3043,'127.0.0.1',()=>console.log('http://127.0.0.1:3043'));
