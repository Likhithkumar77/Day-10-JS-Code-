// Create practical examples using some() and every().

//some(): Returns true if at least one element satisfies the condition.(OR ||)
//
const numbers = [10, 20, 30, 40, 50]
const hasGreaterThan35 = numbers.some(num => num > 35)
console.log(hasGreaterThan35)

//Check if any name starts with "A"
const names = ["Arun", "Browny", "David", "Emma"]
const hasNameStartingWithA = names.some(name => name.startsWith("A"))
console.log(hasNameStartingWithA)



//every(): Returns true only if all elements satisfy the condition.(AND &&)

const number = [10, 20, 30, 40, 50]
const allPositive = number.every(num => num > 0)
console.log(allPositive)

//Check if all names have more than 3 characters.
const name = ["John", "Alice", "David", "Emma"];
const allLongNames = names.every(name => name.length > 3);
console.log(allLongNames); // true

