const displayINRCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0, // This removes the decimal places
      maximumFractionDigits: 0  // Ensures no decimal places are shown
    }).format(amount);
  };
  
  export default displayINRCurrency;
  