import React from 'react';
import Button from './Button';
import './ButtonGrid.css';

const ButtonGrid = ({ onButtonClick }) => {
  const buttons = [
    ['C', '±', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=']
  ];

  const getButtonType = (value) => {
    if (value === 'C' || value === '±' || value === '%') return 'function';
    if (['+', '-', '×', '÷', '='].includes(value)) return 'operator';
    if (value === '0') return 'zero';
    return 'number';
  };

  return (
    <div className="button-grid">
      {buttons.map((row, rowIndex) => (
        <div key={rowIndex} className="button-row">
          {row.map((button) => (
            <Button
              key={button}
              value={button}
              type={getButtonType(button)}
              onClick={() => onButtonClick(button)}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default ButtonGrid;