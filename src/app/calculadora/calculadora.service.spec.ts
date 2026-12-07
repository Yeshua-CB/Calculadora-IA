import { CalculadoraService } from './calculadora.service';

describe('CalculadoraService', () => {
  let calculator: CalculadoraService;

  beforeEach(() => {
    calculator = new CalculadoraService();
  });

  it('calculates the four basic operations', () => {
    calculator.inputDigit('8');
    calculator.setOperator('+');
    calculator.inputDigit('2');
    calculator.calculate();
    expect(calculator.display()).toBe('10');

    calculator.clear();
    calculator.inputDigit('8');
    calculator.setOperator('−');
    calculator.inputDigit('2');
    calculator.calculate();
    expect(calculator.display()).toBe('6');

    calculator.clear();
    calculator.inputDigit('8');
    calculator.setOperator('×');
    calculator.inputDigit('2');
    calculator.calculate();
    expect(calculator.display()).toBe('16');

    calculator.clear();
    calculator.inputDigit('8');
    calculator.setOperator('÷');
    calculator.inputDigit('2');
    calculator.calculate();
    expect(calculator.display()).toBe('4');
  });

  it('shows a recoverable error when dividing by zero', () => {
    calculator.inputDigit('8');
    calculator.setOperator('÷');
    calculator.inputDigit('0');
    calculator.calculate();

    expect(calculator.display()).toBe('Error');
    expect(calculator.error()).toBe('No se puede dividir entre cero.');

    calculator.inputDigit('5');
    expect(calculator.display()).toBe('5');
    expect(calculator.error()).toBeNull();
  });

  it('clears the current calculation', () => {
    calculator.inputDigit('9');
    calculator.setOperator('+');
    calculator.clear();

    expect(calculator.display()).toBe('0');
    expect(calculator.error()).toBeNull();
  });
});
