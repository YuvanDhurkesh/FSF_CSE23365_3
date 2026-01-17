import React, { useState } from 'react';
import './Calculator.css';

const Calculator = () => {
  const [display, setDisplay] = useState('');
  const [result, setResult] = useState('');

  const handleClick = (value) => {
    if (result && !['+', '-', '*', '/'].includes(value)) {
      setDisplay(value);
      setResult('');
    } else {
      setDisplay(prev => prev + value);
    }
  };

  const handleClear = () => {
    setDisplay('');
    setResult('');
  };

  const handleCalculate = () => {
    try {
      // Safe evaluation for basic math
      // eslint-disable-next-line no-new-func
      const calcResult = Function('"use strict";return (' + display + ')')();
      setResult(calcResult);
      setDisplay(String(calcResult));
    } catch (error) {
      setDisplay('Error');
      setTimeout(() => setDisplay(''), 1000);
    }
  };

  const buttons = [
    '7', '8', '9', '/',
    '4', '5', '6', '*',
    '1', '2', '3', '-',
    'C', '0', '=', '+'
  ];

  return (
    <div className="calculator-container animate-pop">
      <div className="calc-display">
        {display || '0'}
      </div>
      <div className="calc-grid">
        <button className="calc-btn btn-clear" onClick={handleClear}>C</button>
        <button className="calc-btn" onClick={() => handleClick('(')}>(</button>
        <button className="calc-btn" onClick={() => handleClick(')')}>)</button>
        <button className="calc-btn btn-operator" onClick={() => handleClick('/')}>/</button>

        <button className="calc-btn" onClick={() => handleClick('7')}>7</button>
        <button className="calc-btn" onClick={() => handleClick('8')}>8</button>
        <button className="calc-btn" onClick={() => handleClick('9')}>9</button>
        <button className="calc-btn btn-operator" onClick={() => handleClick('*')}>×</button>

        <button className="calc-btn" onClick={() => handleClick('4')}>4</button>
        <button className="calc-btn" onClick={() => handleClick('5')}>5</button>
        <button className="calc-btn" onClick={() => handleClick('6')}>6</button>
        <button className="calc-btn btn-operator" onClick={() => handleClick('-')}>-</button>

        <button className="calc-btn" onClick={() => handleClick('1')}>1</button>
        <button className="calc-btn" onClick={() => handleClick('2')}>2</button>
        <button className="calc-btn" onClick={() => handleClick('3')}>3</button>
        <button className="calc-btn btn-operator" onClick={() => handleClick('+')}>+</button>

        <button className="calc-btn" onClick={() => handleClick('0')}>0</button>
        <button className="calc-btn" onClick={() => handleClick('.')}>.</button>
        <button className="calc-btn btn-equal" onClick={handleCalculate}>=</button>
      </div>
    </div>
  );
};

export default Calculator;
