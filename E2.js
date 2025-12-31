function double(x) {
  return x * 2;
}

function logDouble(x) {
  console.log("Input is:", x);
  const result = double(x);
  console.log("Output is:", result);
  return result;
}

logDouble(5);
