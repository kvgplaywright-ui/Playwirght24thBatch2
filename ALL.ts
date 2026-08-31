/* TypeScript & JavaScript – Simple Learning Notes
1. Variables
•	let → value can change.
•	Let Studname =  “venugopal”
•	const → value cannot be reassigned.
•	var → older way; normally prefer let/const.
let age: number = 25;
const name: string = "Ravi";
2. Data Types
•	string → text
•	number → numbers
•	boolean → true / false
•	any → can hold any type (avoid when possible)
•	undefined → value not assigned
•	null → intentionally empty
let name: string = "Ravi";
let age: number = 25;
let active: boolean = true;
3. Operators
•	+  -  *  /  % → arithmetic
•	== / === → comparison (prefer ===)
•	&& / || / ! → logical
•	=, +=, -= → assignment
4. Conditions
if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
•	Use switch when there are many fixed choices.
5. Loops
for (let i = 0; i < 5; i++) {
    console.log(i);
}
•	for → repeat a known number of times
•	while → repeat while a condition is true
•	do...while → runs at least once
•	for...of → values
•	for...in → indexes/keys
6. Arrays
let marks: number[] = [10, 20, 30];
console.log(marks[0]);
console.log(marks.length);
•	Index starts at 0.
•	length gives the number of elements.
7. Tuple
let student: [string, number] = ["Ravi", 25];
•	Tuple stores fixed-position values with specific types.
8. Functions
function add(a: number, b: number): number {
    return a + b;
}
console.log(add(10, 20));
•	Function = reusable block of code.
•	return sends a value back.
9. Arrow Function
const add = (a: number, b: number): number => a + b;
•	Short syntax for functions.
10. Object, Class & Constructor
class Student {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    display(): void {
        console.log(this.name);
    }
}

let s = new Student("Ravi");
s.display();
•	Class → blueprint.
•	Object → actual instance created from a class.
•	Constructor → runs when an object is created.
•	Method → function inside a class.
11. Access Modifiers
•	public → accessible everywhere.
•	private → accessible only inside the class.
•	protected → class + child classes.
12. Inheritance
class Animal {
    sound() { console.log("Sound"); }
}

class Dog extends Animal {
    bark() { console.log("Bark"); }
}
•	Inheritance allows one class to reuse another class.
13. Interface
interface User {
    name: string;
    age: number;
}

let u: User = { name: "Ravi", age: 25 };
•	Interface defines the required structure of an object.
14. Set & Map
let nums = new Set<number>();
nums.add(10);
nums.add(10); // duplicate ignored

let users = new Map<string, number>();
users.set("Ravi", 25);
•	Set → unique values.
•	Map → key-value pairs.
15. Errors
•	Compile-time error → TypeScript/code syntax or type problem found before execution.
•	Runtime error → problem occurs while the program is running.
•	Use try/catch to handle runtime errors.
Quick Learning Order
•	1. Variables & Data Types
•	2. Operators
•	3. Conditions
•	4. Loops
•	5. Arrays & Tuples
•	6. Functions & Arrow Functions
•	7. Objects & Classes
•	8. Constructor & Access Modifiers
•	9. Inheritance & Interfaces
•	10. Set, Map & Error Handling
Remember
•	Variable = stores data
•	Function = performs work
•	Class = blueprint
•	Object = instance of a class
•	Array = multiple values
•	Interface = structure/rules
•	Set = unique values
•	Map = key + value
 */

let studname = "venugopal"
let studname =" gopal"
const phonenumber = 8008210229
const phonenumber = 7331174136
var  studmarks = 73
var studmark =84


//Data Type 

let a:number =5 
let b:number = 10
let nameDT: string ="venugopal"


console.log(a+b)
console.log(a-b)
console.log(a/b)
console.log(a%b)



