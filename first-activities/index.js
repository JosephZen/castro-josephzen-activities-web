console.log("Hello, World!");
console.log(" ");
console.log("Uma");
console.log(" ");

//OLD
var name = "Josephzen Castro";
console.log(name);
console.log(" ");
console.log("My name is " + name);

//New
let firstname = "Josephzen"; //changeable 
firstname = "Zen"; //firstname is changed to Uma
const lastName = "Castro"; //constant
console.log("My name is" +" " + firstname +" "+ lastName);


const first = 20;
const second = 50;
const sum = first + second;

console.log("The sum is", " ", first * second);
console.log("The sum is", " ", (first - second));
console.log("The sum is", " ", first + second);
console.log("The sum is", " ", first / second);

//LOOP
for (let a = 0; a <5; a++) {
    console.log(a);
}

let counter = 10;
while (counter > 0) {
    console.log(counter);
    counter--;
}

const student = ["Uma", "Zen", "Joseph", "Castro"];
student.forEach((s) => {
    console.log("Hello ", s );
});

const age = 21;
if (age >= 18) {
    console.log("You are legal to drink.");
} else {
    console.log("You are A minor.");
}


const ages = [18, 10, 20, 9, 100];
ages.forEach((ages) => {
    if (ages >= 60) {
        console.log("Age", ages, ": You are too old to drink.");
    } else if (ages >= 18) {
        console.log("Age", ages, ": You are legal to drink.");
    } else {
        console.log("Age", ages, ": You are A minor.");
    }
});