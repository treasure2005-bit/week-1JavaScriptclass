//they are majorly three;
/* 
objects
arrays
functions
 */

//objects
// let person ={
//     firstName : "Ankunda",
//     lastName : "Treasure",
//     Age : 20,
//     isStudent : true,
// };

// Age=30
// console.log(person.firstName);
// console.log(person.Age);

//arrays
// let fruits = ["apple", "orange", "jackfruit"];
//arrays are similar to ordered lists though when numbering them we start from (0)
// fruit (0) = apple
// fruit (1) = orange
// fruit (2) = jackfruit
// console.log(fruits[0]); // "apple"
// console.log(fruits[1]); // "orange"
// console.log(fruits[2]); // "jackfruit"

//functions
// let a = 5;
// let b = 3;
// function add(a, b){
//     return a+b;
// }
// let result = add(5, 3);
// console.log(result);
// console.log(add(a, b));

//square
// let n = 6;

// function squareNumber(n) {
//   return n * n;
// }

// console.log(squareNumber(n)); // ✅ Output: 36
//multiply
// let s = 3;
// let e = 2;

// function multiplyNumbers(s, e) {
//   return s * e;
// }

// console.log(multiplyNumbers(s, e)); // ✅ Output: 6
// let totalPrice = 350000;
// let transportFee = 0.05;
// let quantity = 2;

// let x = totalPrice
// let y = transportFee
// let r = quantity
// // function multiplyNumbers(r, x){
//   return r * x;
// }
// console.log(multiplyNumbers(r, x));

// let priceWithnoTransportFee = 700000
// let quantity = 2;
//  let a = priceWithnoTransportFee
//  let b = quantity
//  function addNumbers(a, b){
//   return a+b;
//  }
// console.log(addNumbers(a+b));

// function calcutotalprice(){
//   const transportpercntage= 0.05

//   let quantity = 2
//   let unitprice = 350000
//   let transportfee = transportpercntage * unitprice
//   let totalprice = unitprice * quantity + transportfee
//   return totalprice

// }

// console.log(calcutotalprice())

// // functions with strings

// function printFullName(){
//   let firstName = "Treasure";
//   let lastName = "Ankunda";
//   let space = ""
//   let fullName = firstName + space + lastName;
//   return fullName
// }
// console.log(printFullName())

// how to use objects in functions
let unitprice;
let quantity;
let address;
let productName;
let transportFee;
let vatFee;
let paymentMethod;
let calculateSubTotal;
let calculateunitPrice;

let order = {
  unitPrice: 1000000,
  quantity: 3,
  calculateSubTotal: function () {
    return this.unitPrice * this.quantity;
  },
};
order.unitPrice
order.quantity
order.calculateSubTotal()

let car = {
  name : "audi",
  weight : 1000,
  start : function(){
    return "vroom"
  }
}
car.name
car.weight
car.start()
console.log(car.name + car.weight)