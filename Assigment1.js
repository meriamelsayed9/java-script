//  1
let input = Number("123");
console.log(input + 7); 


// 2
let value = 0;

if (!value) {
    console.log("Invalid");
}


// 3
for (let i = 1 ; i <= 10 ; i++) {
    if (i % 2 === 0) {
        continue;
    }
    console.log(i);
}


// 4
let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); 

// 5

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let merged = [...arr1, ...arr2];
console.log(merged);


// 6
let dayNumber = 2;
let day;

switch (dayNumber) {
    case 1:
        day = "Sunday";
        break;
    case 2:
        day = "Monday";
        break;
    case 3:
        day = "Tuesday";
        break;
    case 4:
        day = "Wednesday";
        break;
    case 5:
        day = "Thursday";
        break;
    case 6:
        day = "Friday";
        break;
    case 7:
        day = "Saturday";
        break;
    default:
        day = "Invalid day";
}

console.log(day);


// 7
let words = ["a", "ab", "abc"];
let lengthOfWords = words.map(word => word.length);

console.log(lengthOfWords);


// 8 
function Divisible(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        return "Divisible by both";
    } else {
        return "Not divisible by both";
    }
}

console.log(Divisible(15));


// 9
const square = num => num * num;

console.log(square(5));


// 10
function personInfo({ name, age }) {
    return `${name} is ${age} years old`;
}

const person = {
    name: "John",
    age: 25
};

console.log(personInfo(person));



// 11
function sum(...numbers) {
    return numbers.reduce((total, num) => total + num, 0);
}
console.log(sum(1, 2, 3, 4, 5));


// 12
function successPromise() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}

successPromise().then(result => console.log(result));


// 13
function largestNumber(arr) {
    return Math.max(...arr);
}

console.log(largestNumber([1, 3, 7, 2, 4]));


// 14
function getKeys(obj) {
    return Object.keys(obj);
}

console.log(getKeys({
    name: "John",
    age: 30
}));


// 15
function splitWords(str) {
    return str.split(" ");
}

console.log(splitWords("The quick brown fox"));
