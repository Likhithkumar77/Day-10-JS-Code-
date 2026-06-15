// Implement join(), sort(), map(), filter(), and reduce().

//join(): Combines all array elements into a string.
const fruits = ["Apple", "Banana", "Mango"]
const result = fruits.join(", ")
console.log(result)

//sort(): Sorts array elements.
const numbers = [40, 10, 100, 25, 5]
numbers.sort((a, b) => a - b)
console.log(numbers)

//map(): Creates a new array by transforming each element.
const number = [1, 2, 3, 4, 5]
const squares = number.map(num => num * num)
console.log(squares)

//filter(): Creates a new array containing only elements that satisfy a condition.
const numb = [10, 15, 20, 25, 30]
const evenNumbers = numb.filter(num => num % 2 === 0)
console.log(evenNumbers)

//reduce(): Reduces an array to a single value.
const numbe = [10, 20, 30, 40];
const sum = numbe.reduce((total, num) => total + num, 0);
console.log(sum);




//ALL in one
const employees = [
  { name: "Rahul", salary: 30000 },
  { name: "Priya", salary: 50000 },
  { name: "Amit", salary: 70000 }
];

const names = employees.map(emp => emp.name);
const highSalary = employees.filter(emp => emp.salary > 40000);
const totalSalary = employees.reduce(
  (sum, emp) => sum + emp.salary,
  0
);
const nameList = names.join(", ");
console.log("Names:", nameList);
console.log("High Salary:", highSalary);
console.log("Total Salary:", totalSalary);


