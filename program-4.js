function countMultiples(nums) {
  let result = {};

  for (let i = 1; i <= 9; i++) {
    let count = 0;
    for (let num of nums) {
      if (num % i === 0) {
        count++;
      }
    }
    result[i] = count;
  }

  return result;
}