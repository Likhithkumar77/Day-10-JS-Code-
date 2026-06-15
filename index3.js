// Remove duplicate elements from arrays. 
const arr = [1, 2, 2, 3, 4, 4, 5]
const uniqueArr = [...new Set(arr)]
console.log(uniqueArr)


//
const fruits = ["apple", "banana", "apple", "orange", "banana"]
const uniqueFruits = [...new Set(fruits)]
console.log(uniqueFruits)