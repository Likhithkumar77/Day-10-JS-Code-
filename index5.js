// Create objects using different approaches.

//Object Literal:
const person = {
  name: "John",
  age: 25,
  greet() {
    console.log("Hello");
  }
}
console.log(person.name)
person.greet()

//using new Object:
const personn = new Object();
person.name = "John";
person.age = 25;
console.log(personn);

//
function Persone(name, age) {
  this.name = name;
  this.age = age;
}
const p1 = new Persone("Jason", 25);
const p2 = new Persone("Nair", 30);
console.log(p1);
console.log(p2);
