import { hello, helloName } from './display.js';
import { sum, sub, mul, div } from './compute.js';
import { ageChecker } from './ageChecker.js';


hello();
helloName("Oguri Cap");

console.log("The sum is ", sum (1, 11));
console.log("The difference is ", sub (1, 11));
console.log("The product is ", mul (1, 11));
console.log("The qoutient is ", div (1, 11));

const add = sum(1, 5);
    console.log(add);


//Age Checker
console.log(ageChecker(19));
console.log(ageChecker(10));
console.log(ageChecker(65));