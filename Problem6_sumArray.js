function sumArray(arr) {
  let sum = 0;

  for (let num of arr) {
    sum += num;
  }
  return sum;
}
let numbers = [1, 2, 3, 4];
let totalSum = sumArray(numbers);
console.log(totalSum);
