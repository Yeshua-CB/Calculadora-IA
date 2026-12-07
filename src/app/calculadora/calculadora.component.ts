import { Component } from '@angular/core';
import { CalculadoraService } from './calculadora.service';

@Component({
  selector: 'app-calculadora',
  standalone: true,
  templateUrl: './calculadora.component.html',
  styleUrl: './calculadora.component.css',
})
export class CalculadoraComponent {
  constructor(readonly calculator: CalculadoraService) {}

  readonly digits = ['7', '8', '9', '4', '5', '6', '1', '2', '3'];
  readonly operators = ['÷', '×', '−', '+'] as const;
}
