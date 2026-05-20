
// 29. Compare var, let, and const


// 1. SCOPE


console.log("===== SCOPE EXAMPLES =====");

// var → Function Scope
function testVar() {
    if (true) {
        var name = "Flora";
    }

    console.log("var:", name);
}

testVar();


// let → Block Scope
function testLet() {
    if (true) {
        let age = 22;
        console.log("let inside block:", age);
    }

}

testLet();


// const → Block Scope
function testConst() {
    if (true) {
        const country = "Rwanda";
        console.log("const inside block:", country);
    }

}

testConst();


// 2. REASSIGNMENT


console.log("\n===== REASSIGNMENT EXAMPLES =====");

// var can be reassigned
var score1 = 10;
score1 = 20;

console.log("var reassigned:", score1);


// let can be reassigned
let score2 = 15;
score2 = 30;

console.log("let reassigned:", score2);


// const cannot be reassigned
const PI = 3.14;

// PI = 3.14159; // ERROR

console.log("const value:", PI);


// 3. HOISTING


console.log("\n===== HOISTING EXAMPLES =====");


// var hoisting
console.log(city);

var city = "Kigali";


// let hoisting

let userName = "Flora";

console.log(userName);


// const hoisting

const countryName = "Rwanda";

console.log(countryName);


// FINAL COMPARISON

console.log("\n===== FINAL DIFFERENCES =====");

console.log(`
var:
- Function scoped
- Can be reassigned
- Can be redeclared
- Hoisted with undefined

let:
- Block scoped
- Can be reassigned
- Cannot be redeclared
- Hoisted but not initialized

const:
- Block scoped
- Cannot be reassigned
- Cannot be redeclared
- Hoisted but not initialized
`);

