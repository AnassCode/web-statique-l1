// This is my fisrt JavaScript code!
console.log("Hello World");

//-------VARIABLES-------

// cannot be a reserved keyword
// should be meaningful
// cannot start with a number (1name)
// cannot contain a space or hypen (-)
// Are case-sensitive
let name = 'Anas';
console.log(name);

// "let FirstName" is different
let firstName = "Anas";
let lastName = "Loukili";
// ou : let firstName ="Anas", lastName ="loukili";

//-------CONSTANTS-------

const interestRate = 1;
console.log(interestRate);

// let interestRate = 0.3;
// interestRate = 1;
// console.log(interestRate);

//ne marche pas (on peut pas changer une const):
//  const interestRate = 0.3;
//  interestRate = 1;
//  console.log(interestRate);

//-------Primitives Types-------

let nom = "anas"; // String Literal
let age = "19"; //number literal
let isApproved = true // boolean literal (ou false)
let nomDeFamille = undefined;
let selectedColor = null;

//-------Dynamic typing-------
// de base name c'est un string
name = 1;

//-------Object-------

let person = {
    name:'Mosh',
    age:30
}

// Dot notation
person.name = 'John';

// Bracket notation
person['name'] = 'Mary';

let selecetion = 'age';
person[selecetion] = 20;

console.log(person);
console.log(person.name);
console.log(person.age);

//-------Arrays-------

let selectedColors = ['red','blue'];
selectedColors[2] = 'green';
selectedColors[3] = 1;
console.log(selectedColors);
console.log(selectedColors[0]);
console.log(selectedColors[2]);
console.log(selectedColors.length);

//-------Functions-------
// performing a task

function greet() {
    console.log('Hello World');
}
greet();

function greet_2(name){
    console.log('Hello World ' + name);
}
greet_2('John');
greet_2('Mary');

function greet_3(name, lastName){
    console.log('Hello World ' + name + ' ' + lastName);
}
greet_3('John','Smith');

//-------Types of functions-------
// calculating a value

function square(number){
    return number*number;
}

console.log(square(2))
//même chose que :
//let number = square(2);
//console.log(number);
