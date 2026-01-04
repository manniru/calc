import { useState } from 'react';
import './Calculator.css';

type Operation = '+' | '-' | '×' | '÷' | null;

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<string | null>(null);
  const [operation, setOperation] = useState<Operation>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }
    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const toggleSign = () => {
    setDisplay(display.charAt(0) === '-' ? display.slice(1) : '-' + display);
  };

  const inputPercent = () => {
    const value = parseFloat(display);
    setDisplay(String(value / 100));
  };

  const performOperation = (nextOperation: Operation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(display);
    } else if (operation) {
      const currentValue = parseFloat(previousValue);
      let result: number;

      switch (operation) {
        case '+':
          result = currentValue + inputValue;
          break;
        case '-':
          result = currentValue - inputValue;
          break;
        case '×':
          result = currentValue * inputValue;
          break;
        case '÷':
          result = currentValue / inputValue;
          break;
        default:
          result = inputValue;
      }

      const resultString = String(parseFloat(result.toFixed(10)));
      setDisplay(resultString);
      setPreviousValue(resultString);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = () => {
    if (!operation || previousValue === null) return;

    const inputValue = parseFloat(display);
    const currentValue = parseFloat(previousValue);
    let result: number;

    switch (operation) {
      case '+':
        result = currentValue + inputValue;
        break;
      case '-':
        result = currentValue - inputValue;
        break;
      case '×':
        result = currentValue * inputValue;
        break;
      case '÷':
        result = currentValue / inputValue;
        break;
      default:
        return;
    }

    const resultString = String(parseFloat(result.toFixed(10)));
    setDisplay(resultString);
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(true);
  };

  const formatDisplay = (value: string) => {
    if (value.length > 12) {
      const num = parseFloat(value);
      if (Math.abs(num) >= 1e12 || (Math.abs(num) < 1e-6 && num !== 0)) {
        return num.toExponential(5);
      }
      return value.slice(0, 12);
    }
    return value;
  };

  return (
    <div className="calculator">
      <div className="display">
        <div className="previous-operation">
          {previousValue !== null && operation && (
            <span>{previousValue} {operation}</span>
          )}
        </div>
        <div className="current-value">{formatDisplay(display)}</div>
      </div>

      <div className="keypad">
        <button className="btn function" onClick={clear}>AC</button>
        <button className="btn function" onClick={toggleSign}>±</button>
        <button className="btn function" onClick={inputPercent}>%</button>
        <button
          className={`btn operator ${operation === '÷' ? 'active' : ''}`}
          onClick={() => performOperation('÷')}
        >÷</button>

        <button className="btn" onClick={() => inputDigit('7')}>7</button>
        <button className="btn" onClick={() => inputDigit('8')}>8</button>
        <button className="btn" onClick={() => inputDigit('9')}>9</button>
        <button
          className={`btn operator ${operation === '×' ? 'active' : ''}`}
          onClick={() => performOperation('×')}
        >×</button>

        <button className="btn" onClick={() => inputDigit('4')}>4</button>
        <button className="btn" onClick={() => inputDigit('5')}>5</button>
        <button className="btn" onClick={() => inputDigit('6')}>6</button>
        <button
          className={`btn operator ${operation === '-' ? 'active' : ''}`}
          onClick={() => performOperation('-')}
        >−</button>

        <button className="btn" onClick={() => inputDigit('1')}>1</button>
        <button className="btn" onClick={() => inputDigit('2')}>2</button>
        <button className="btn" onClick={() => inputDigit('3')}>3</button>
        <button
          className={`btn operator ${operation === '+' ? 'active' : ''}`}
          onClick={() => performOperation('+')}
        >+</button>

        <button className="btn zero" onClick={() => inputDigit('0')}>0</button>
        <button className="btn" onClick={inputDecimal}>.</button>
        <button className="btn equals" onClick={calculate}>=</button>
      </div>
    </div>
  );
}

export default Calculator;
