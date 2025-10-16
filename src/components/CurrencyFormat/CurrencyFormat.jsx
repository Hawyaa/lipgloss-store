import React from 'react';
import './CurrencyFormat.css';

const CurrencyFormat = ({ amount, currency = 'USD', className = '' }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <span className={`currency-format ${className}`}>
      {formatAmount(amount)}
    </span>
  );
};

export default CurrencyFormat;