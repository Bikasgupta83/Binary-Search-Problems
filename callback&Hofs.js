// Callback function -> 
// callback is the function that as another function as an argument.

// Higher Order Function ->
//Higher Order Function is a function that take another function as parameter.



function sum(a, b) {
    console.log(a + b);
}
function product(a, b) {
    console.log(a * b);
}
function sub(a, b) {
    console.log(a - b);
}

function calculator(callback) {
    callback(2, 3);
}

// calculator(sum);
// calculator(product);
// calculator(sub);


// calculator is a Higher Order function
// sum,product & sub is Callback function





//##################### Higher Order Function Example #################
function operation() {
    return function sum() {
        console.log("sum");
    }
}

//Approach 1
// let op = operation();
// op();

//Approach 2
// operation()();






const developerIncrement = (salary) => { // 10%
    let totalIncrement = 10;
    return salary+totalIncrement/100;
}
const testerIncrement = (salary) => { //5%
    let totalIncrement = 5;
    return salary+totalIncrement/100;
}
const managerIncrement = (salary) => { // 15%
    let totalIncrement = 15;
    return salary+totalIncrement/100;
}

function totalSalary(callback,baseSalary){
    return totalSalary;
}

console.log(testerIncrement(1000));