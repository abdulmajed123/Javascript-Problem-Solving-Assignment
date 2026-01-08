function removeDuplicates(arr) {
  let unique = [];

  for (let num of arr) {
    if (!unique.includes(num)) {
      unique.push(num);
    }
  }
  return unique;
}
let numbers = [1, 2, 2, 3, 4, 4];
let uniqueArray = removeDuplicates(numbers);
console.log(uniqueArray);
