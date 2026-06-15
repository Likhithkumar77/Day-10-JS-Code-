// Practice array iteration using for, for...of, and forEach().

//for:
const numbers = [10,20,30,40,50]
let sum = 0
for (let i=0; i < numbers.length; i++) {
    sum += numbers[i]
}
console.log("Sum =", sum)

//for:
const fruits = ["Apple", "Banana", "Mango", "Orange"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}



//for of:
const number = [1,2,3,4,5,6]
for(const num of numbers){
    if(num % 2 == 0){
        console.log(num)
    }
}

//for of:
const fruitss = ["Apple", "Banana", "Mango", "Orange"];
for (const fruit of fruitss) {
  console.log(fruit);
}



//forEach()
const names = ["john", "alice", "david"];
names.forEach(name => {
  console.log(name.toUpperCase());
});

//forEach()
const fruitt = ["Apple", "Banana", "Mango", "Orange"];

fruits.forEach(function(fruitt) {
  console.log(fruitt);
});
