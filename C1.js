function calculatePrice(basePrice, taxRate = 0.12) {
  return basePrice + basePrice * taxRate;
}

console.log(calculatePrice(100));        // 112
console.log(calculatePrice(100, 0.2));   // 120
