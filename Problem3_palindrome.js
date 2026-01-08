function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}

let result1 = isPalindrome("madam");
let result2 = isPalindrome("hello");

console.log(result1);
console.log(result2);
