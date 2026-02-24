function calculate(num1, num2, operation) {
  return operation(num1, num2);
}

function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

let result1 = calculate(5, 3, add);
console.log("Addition Result:", result1);

let result2 = calculate(5, 3, multiply);
console.log("Multiplication Result:", result2);



/*
Algorithm:

1.Start
2.Define a function calculate(num1, num2, operation)
3.Inside it, return the result of operation(num1, num2)
4.Define a function add(a, b) that returns a + b
5.Define a function multiply(a, b) that returns a * b
6.Call calculate() and pass numbers + callback function
7.Print the result
8.End

*/