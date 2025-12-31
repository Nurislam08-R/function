function applyToArray(arr, fn) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(fn(arr[i]));
  }
  return result;
}

const numbers = [1, 2, 3];
function double(x) {
  return x * 2;
}

const result = applyToArray(numbers, double);
console.log(result); // [2, 4, 6]
