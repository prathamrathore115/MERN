let arr = [0, 1, 2, 3, 4];

// console.log(
//   arr.map((value) => {
//     return value * value;
//   }),
// );
console.log(
  arr.reduce((acc, value) => {
    return acc + value;
  }),
);

let temp = arr.filter((val) => {
  return val % 2 == 0;
});

console.log(temp);

console.log(arr.includes(2));

