import { Component, inject } from '@angular/core';
import { MATERIALY } from './dane';
import { PamiecService } from './pamiec.service';
@Component({selector:'app-root',standalone:true,templateUrl:'./app.html',styleUrl:'./app.css'})
export class App {readonly materialy=MATERIALY;readonly pamiec=inject(PamiecService);}
