function filterPassing(scores, isPassing) {
  const result = [];
  for (let i = 0; i < scores.length; i++) {
    if (isPassing(scores[i])) {
      result.push(scores[i]);
    }
  }
  return result;
}

const scores = [95, 40, 76, 88, 55];
function passingCheck(score) {
  return score >= 60;
}

const passed = filterPassing(scores, passingCheck);
console.log(passed); // [95, 76, 88]
