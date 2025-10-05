// addition operator 
let num1 = 200;
let num2 = 128;
let num3 = 78;
let num4 = 184;

let totalNum = num1 + num2 + num3 + num4;
console.log(totalNum);



// Subtraction operation 
let n1 = 500;
let n2 = 200;

let totalSub = n1 - n2 
console.log(totalSub);



// Multiplication operator 
let ml1 = 15;
let ml2 = 25;
let ml3 = 5;

let totalMl = ml1 * ml2 * ml3;
console.log(totalMl);



// Devetion Operator
let d1 = 50000;
let d2 = 75; 
let d3 = d1 / d2;
console.log(d3);



//If , Else Condition
let a = 60;
let b = 25;
let c = 100;

if ((a > b) && (a > c)) {
    console.log("a is the largest number");
} 
else if ( b > c){
    console.log("b is the largest number");
}
else {
    console.log("c is the largest number");
}


// Switch Statement
let day = 3;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday";
        break;
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday";
        break;
    case 5:
        dayName = "Friday";
        break;
    case 6:
        dayName = "Saturday";
        break;
    case 7:
        dayName = "Sunday";
        break;
    default:
        dayName = "Invalid day";
}

console.log(dayName);



// For loop
let x = 5
for (let i = 1; i <= 10; i++) {
  console.log( x * i); 
};


// While loop
let count = 1;
while (count <= 5) {
  console.log(count);
  count++;
};

// Do While loop
let Dcount = 1;
do {
  console.log(Dcount);
  Dcount++;
} while (Dcount <= 5);


// Function
function compare(a, b) {
    if (a > b) {
        return 'A is gatter than B';
    } else if (a < b) {
        return 'B is gatter than A';
    }
};

console.log(compare(1, 2));



// Call Back Function
function greet(name, callback) {
  console.log(`Hello, ${name}!`);
  callback();
}

function health() {
  console.log("How are you?");
}

greet("Friend", health);



// Recursive Function
function working(n) {
  if(n === 0) {
    console.log("TASK COMPLETED!")
    return;
  }
  console.log("I'm working.")
  working(n - 1)
}
working(2);

