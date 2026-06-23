// Q.1

var a = 32;
var b = 23;

console.log(a + b);

// Q.2

console.log(a < 10 && a > b);

// Q.3

var flag1 = (a % 10) != 0;
var flag2 = (b % 10) != 0;

console.log(!(flag1 && flag2));

// Q.4

var n = 58489;
while (n >= 10) {
    n = Math.floor(n / 10);
}

console.log(n);  

// Q.5

n = 58489;
console.log(n % 10);

// Q.6

let x = 6;
let y = 4;

console.log(x % y);

// Q.7 

console.log(x * y);

// Q.8

let p = 91;
let q = 94;
let r = 95;

console.log("Total Marks = " + (p + q + r));
console.log("Average Marks = " + (p + q + r) / 3);