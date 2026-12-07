import { Component } from '@angular/core';
import { CalculadoraComponent } from './calculadora/calculadora.component';

@Component({
  imports: [CalculadoraComponent],
  selector: 'app-root',
  template: '<app-calculadora />',
})
export class App {
}
