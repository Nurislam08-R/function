function average(...nums) {
  if (nums.length === 0) {
    return null;
  }
  const sum = nums.reduce((acc, num) => acc + num, 0);
  return sum / nums.length;
}

console.log(average(10, 20, 30)); // 20
console.log(average());           // null
