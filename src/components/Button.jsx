import React from 'react';
import './Button.css';

const Button = ({ value, type, onClick }) => {
  return (
    <button 
      className={`button button-${type}`}
      onClick={onClick}
    >
      {value}
    </button>
  );
};

export default Button;