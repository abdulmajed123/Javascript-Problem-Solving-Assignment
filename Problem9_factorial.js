function factorial(num) {
  let result = 1;

  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
let num = 5;
let factorialResult = factorial(num);
console.log(factorialResult);
