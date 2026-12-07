import { Injectable, signal } from '@angular/core';

type Operator = '+' | '−' | '×' | '÷';

@Injectable({ providedIn: 'root' })
export class CalculadoraService {
  readonly display = signal('0');
  readonly error = signal<string | null>(null);

  private accumulator: number | null = null;
  private operator: Operator | null = null;
  private replaceDisplay = true;

  inputDigit(digit: string): void {
    this.clearError();

    if (this.replaceDisplay) {
      this.display.set(digit);
      this.replaceDisplay = false;
      return;
    }

    if (this.display().replace('-', '').length < 12) {
      this.display.update((value) => (value === '0' ? digit : value + digit));
    }
  }

  inputDecimal(): void {
    this.clearError();

    if (this.replaceDisplay) {
      this.display.set('0.');
      this.replaceDisplay = false;
    } else if (!this.display().includes('.')) {
      this.display.update((value) => value + '.');
    }
  }

  setOperator(operator: Operator): void {
    this.clearError();

    if (this.accumulator !== null && this.operator !== null && !this.replaceDisplay) {
      const result = this.calculateValue(this.accumulator, Number(this.display()), this.operator);
      if (result === null) {
        return;
      }
      this.display.set(this.format(result));
      this.accumulator = result;
    } else {
      this.accumulator = Number(this.display());
    }

    this.operator = operator;
    this.replaceDisplay = true;
  }

  calculate(): void {
    if (this.accumulator === null || this.operator === null || this.replaceDisplay) {
      return;
    }

    const result = this.calculateValue(this.accumulator, Number(this.display()), this.operator);
    if (result === null) {
      return;
    }

    this.display.set(this.format(result));
    this.accumulator = null;
    this.operator = null;
    this.replaceDisplay = true;
  }

  clear(): void {
    this.display.set('0');
    this.error.set(null);
    this.accumulator = null;
    this.operator = null;
    this.replaceDisplay = true;
  }

  private calculateValue(left: number, right: number, operator: Operator): number | null {
    if (operator === '÷' && right === 0) {
      this.display.set('Error');
      this.error.set('No se puede dividir entre cero.');
      this.accumulator = null;
      this.operator = null;
      this.replaceDisplay = true;
      return null;
    }

    switch (operator) {
      case '+':
        return left + right;
      case '−':
        return left - right;
      case '×':
        return left * right;
      case '÷':
        return left / right;
    }
  }

  private format(value: number): string {
    return String(Number(value.toFixed(10)));
  }

  private clearError(): void {
    if (this.error() !== null) {
      this.clear();
    }
  }
}
