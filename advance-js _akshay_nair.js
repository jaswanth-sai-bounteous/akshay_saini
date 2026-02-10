/*******************************************************
 * Namaste JavaScript - Season 1 (Akshay Saini)
 * Personal Notes + Examples
 * 
 * Topics covered:
 * - Execution Context
 * - Hoisting
 * - Scope & Lexical Environment
 * - Closures
 * - Functions & Callback
 * - setTimeout + Event Loop
 * - Block Scope & Shadowing
 * - let / const / var
 * - Higher Order Functions
 *******************************************************/


/* ================================
   1. Execution Context
   ================================ */

/*
Everything in JS runs inside an Execution Context.

Execution Context has 2 phases:
1. Memory Creation Phase
2. Code Execution Phase
*/

var a = 10;

function square(num) {
  var result = num * num;
  return result;
}

var square2 = square(a);

/*
Important points:
- Global Execution Context is created first
- Functions get their own execution context
- JS is synchronous & single-threaded
*/



/* ================================
   2. Hoisting
   ================================ */

/*
Hoisting means:
- variables declared with var are hoisted as undefined
- functions are hoisted completely
*/

console.log(x); // undefined
hoistedFn();    // works

var x = 7;

function hoistedFn() {
  console.log("Function hoisted");
}

/*
- let & const are hoisted but in Temporal Dead Zone
*/



/* ================================
   3. Scope & Lexical Environment
   ================================ */

/*
Lexical Environment = local memory + reference to parent env
*/

function outer() {
  var outerVar = 100;

  function inner() {
    console.log(outerVar);
  }

  inner();
}

outer();

/*
Scope chain goes upwards, never downwards
*/



/* ================================
   4. Closures
   ================================ */

/*
A function bundled with its lexical scope is called a closure
*/

function makeCounter() {
  var count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counter1 = makeCounter();
counter1(); // 1
counter1(); // 2

/*
Closures are used in:
- data hiding
- memoization
- callbacks
*/



/* ================================
   5. Functions & Callback Functions
   ================================ */

/*
Functions are first-class citizens:
- can be passed as arguments
- can be returned from functions
*/

function greet(callback) {
  console.log("Hello");
  callback();
}

greet(function () {
  console.log("World");
});

/*
JS is async because of callbacks
*/



/* ================================
   6. setTimeout & Event Loop
   ================================ */

console.log("Start");

setTimeout(function () {
  console.log("Timer");
}, 0);

console.log("End");

/*
Output:
Start
End
Timer

Reason:
- setTimeout goes to Web APIs
- callback goes to Callback Queue
- Event Loop checks Call Stack
*/



/* ================================
   7. Block Scope & Shadowing
   ================================ */

var y = 50;

{
  let y = 20; // shadows outer y
  console.log(y); // 20
}

console.log(y); // 50

/*
Shadowing rules:
- var can be shadowed by let
- illegal shadowing: let by var
*/



/* ================================
   8. let vs const vs var
   ================================ */

/*
var:
- function scoped
- can be redeclared
- hoisted

let:
- block scoped
- cannot be redeclared
- TDZ

const:
- same as let but needs initialization
*/

const PI = 3.14;
// PI = 3; ❌ error



/* ================================
   9. Higher Order Functions
   ================================ */

/*
A function that takes another function as argument
or returns a function
*/

const numbers = [1, 2, 3, 4];

const doubled = numbers.map(function (num) {
  return num * 2;
});

const even = numbers.filter(num => num % 2 === 0);

const sum = numbers.reduce((acc, curr) => acc + curr, 0);

console.log(doubled, even, sum);

/*
Used heavily in functional programming
*/


/* ================================
   10. Trust Issues with setTimeout
   ================================ */

setTimeout(() => {
  console.log("Hello after 5s");
}, 5000);

/*
Even after 5s, callback waits until call stack is empty
*/


/*******************************************************
 * End of Namaste JS S1 Notes
 *******************************************************/
