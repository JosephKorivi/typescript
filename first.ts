/* console.log(`this is my typescript project`);
let num :number = 10;
console.log(num);
let haha:string = "typescript";
console.log(haha);
*/


// variables
/* let num:number = 50;
console.log(num + 500);

const PI:number = 3.14;
console.log(PI);

var name1:string = "typescript";
console.log(name1);
 */
// Data types 

/* 
1. number
2. string   
3. boolean
4. null
5. undefined
6. object
7. arrays
*/

/* let statement:boolean = true;
console.log(statement);

let names:string[] = ["typescript", "javascript", "python"];
console.log(names);

const users: {name:string; age:number, email:string} = {
    name: "typescript",
    age: 10,
    email: "typescript.com" 
}

console.log(users); 
*/


// Functions with Annotations

/* 
let a: any = "10";
console.log(a);
 */;
/* function users(x:number, y:number):number {
    return (x + y) * (x * y);
}
console.log(users(10, 20));

 */

// Interfaces
/* 
interface Detail {Username: string; Age: number; Email: string}
const a: Detail = {
    Username: "Something",
    Age: 24,
    Email: "something.com"
}

console.log(a);
 */

// classes
/* 
class myapp {
    name1:string;
    constructor (name1) {
        this.name1 = name1;
    }
    getName(){
        console.log(this.name1);
    }
}
let user1 = new myapp("typescript");
user1.getName();
 */

// Arrays and its methods

/* 
    1. length
    2. push
    3. pop
    4. shift
    5. unshift
    6. slice
    7. concat

*/
/* 
let number: number[] = [1, 2, 3, 4];
console.log(number);
// 1. length
console.log(number.length);
// 2. push
number.push(5);
console.log(number);
// 3. pop
number.pop();
console.log(number);
// 4. shift -- removes at the beginning
number.shift();
console.log(number);
// 5. unshift -- adds at the beginning
number.unshift(1);
console.log(number);
// 6. slice -- extract the range mentioned from the array inclusive.
number.slice(0, 2);
console.log(number);
// 7. concat
number.concat([6, 7, 8]);
console.log(number);
 */



// Higher Order Functions

// map function..
/* 
let array : number [] = [1, 2, 3, 4];
let newArray = array.map((a) => a * a);
console.log(newArray);
 */
// filter function..
/* let evenNumbers : number  [] = array.filter((a) => a % 2 === 0);
console.log(evenNumbers);

 */
// reduce

/* 
    the reduce method reduces the array into a single value.by repetitive calculation or accumulation.

    => firstValue = Accumulator
    => SecondValue = currentValue
*/
/* 
let reduceArray : number [] = [1, 2, 3, 4];
let sum = reduceArray.reduce((a, b) => a + b);
console.log(sum);
 */

// for each and findIndex
/* 
const Fruits: string[] = ["apple", "banana", "mango", "orange"];
Fruits.forEach((a) => console.log(a));

let score: number[] = [10, 20, 30, 40];
let index = score.find((a) => a > 20);
let indexOne = score.findIndex((a) => a > 30);
console.log(index);
console.log(indexOne);
 */

// Inheritance (OOP)

/* 
    inherits the properties and methods of a parent class to a child class.
*/

// inheritance 
// parent class
// child class
/* 
class Parent {
    name;
    setmyName(name) {
        this.name = name;
    }
}

class Child extends Parent {
    // name: string = 'charlie';
    myName(): string {
        return this.name;
    }
}

const name1 = new Child();
name1.setmyName('Peter');
console.log(name1.myName());
 */


//  Modules or Modular Approach..
/* 
import login  from "./login";
let loginData = new login();
console.log(loginData.data);

import signUp from "./signup";
let signUpData = new signUp();
console.log(signUpData.data);

 */

// Explicit or Annotations 
/* 
let firstName: string = "Amit";
let lastName: string = "Kumar";

function addStrings (string1: string, string2: string): string {
    return string1 + " " + string2;
}

console.log(addStrings(firstName, lastName));

let num1: number;
console.log(num1); // undefined.
 */


// void type -- purpose of using void is to explanator oriented.

// whenever we doesn't use the return statement then it will return undefined. because by default it takes it as void.
/* 
let number;

function primeNumber () {
    number = 40 * 50 * 44;
}

console.log(primeNumber());

 */

// unknown type -- similar to explicit type.

// let data: any;
/* 
let data: unknown;

data = true;
data = "Amit";
data = 30;

let value: unknown;
value = data; //shows error of the Type 'unknown' is not assignable to type 'string' when assigned to the datatype string.

console.log(value);

 */

// tsc --init -- to create tsconfig.json

// to compile the typescript we use 
// ==> tsc --watch.


// promises: async and await it is used to handle asynchronous operations. 


function fetchData(): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const data = "This is the Fetched Data";
            const error = "This data is not Fetched";
            // resolve('Data fetched successfully');
            resolve(data);
            // reject(error);
        }, 2000);
    });
}


/* fetchData()
.then((data) => {
    console.log("Data Received", data);
})
.catch((error) => {
    console.log("Error", error);
});
 */

// promises with Async.

async function fetchDataAsync() {
    try {
        let data = await fetchData();
        console.log(data);
    } catch (error) {
        console.log(error);    
    }
}

fetchDataAsync();