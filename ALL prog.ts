// ==========================================================
// 1. VARIABLES + DATA TYPES
// ==========================================================

// const → use when the value should not be reassigned.
// WHY: Our application name does not need to change.
const applicationName: string = "Student Management";

// let → use when the value can change.
// WHY: The student's marks/status may change.
let studentAge: number = 20;
let isStudentActive: boolean = true;

// undefined → value has not been assigned yet.
// WHY: We may receive this value later.
let studentEmail: string | undefined;

// null → intentionally empty.
// WHY: Student may not have a phone number.
let phoneNumber: string | null = null;


// ==========================================================
// 2. ARRAY
// ==========================================================

// Array → stores multiple values of the same type.
// WHY: A student can have multiple subjects.
let subjects: string[] = ["JavaScript", "TypeScript", "Playwright"];

console.log(subjects[0]);       // JavaScript
console.log(subjects.length);  // 3

// Index starts from 0.
// subjects[0] = first value
// subjects[1] = second value
// subjects[2] = third value


// ==========================================================
// 3. TUPLE
// ==========================================================

// Tuple → fixed number of values with fixed types.
// WHY: We know this data must always be:
//      [student name, student age]
let studentInfo: [string, number] = ["Ravi", 20];

console.log(studentInfo[0]); // Ravi
console.log(studentInfo[1]); // 20


// ==========================================================
// 4. OBJECT
// ==========================================================

// Object → stores related information together.
// WHY: Instead of creating separate variables for every
// student detail, we keep them together.
let student = {
    name: "Ravi",
    age: 20,
    active: true
};

console.log(student.name);
console.log(student.age);


// ==========================================================
// 5. INTERFACE
// ==========================================================

// Interface → defines the structure/rules of an object.
// WHY: Every student object should have name, age and active.
interface Student {
    name: string;
    age: number;
    active: boolean;
}

let student1: Student = {
    name: "Ravi",
    age: 20,
    active: true
};


// ==========================================================
// 6. FUNCTION
// ==========================================================

// Function → reusable block of code.
// WHY: We may need to calculate marks many times.
function calculateTotal(mark1: number, mark2: number): number {

    return mark1 + mark2;
}

let total = calculateTotal(80, 90);

console.log("Total:", total);


// ==========================================================
// 7. ARROW FUNCTION
// ==========================================================

// Arrow function → shorter function syntax.
// WHY: Useful for small/reusable operations.
const calculateAverage = (total: number, subjects: number): number => {

    return total / subjects;
};

let average = calculateAverage(total, 2);

console.log("Average:", average);


// ==========================================================
// 8. IF / ELSE
// ==========================================================

// Condition → makes a decision.
// WHY: We need to decide whether the student passed.
if (average >= 50) {

    console.log("Student Passed");

} else {

    console.log("Student Failed");
}


// ==========================================================
// 9. SWITCH
// ==========================================================

// switch → useful when we have multiple fixed choices.
// WHY: We can check different grades easily.
let grade: string = "A";

switch (grade) {

    case "A":
        console.log("Excellent");
        break;

    case "B":
        console.log("Very Good");
        break;

    case "C":
        console.log("Good");
        break;

    default:
        console.log("Needs Improvement");
}


// ==========================================================
// 10. FOR LOOP
// ==========================================================

// for → repeat code a known number of times.
// WHY: We want to print every subject.
for (let i = 0; i < subjects.length; i++) {

    console.log("Subject:", subjects[i]);
}


// ==========================================================
// 11. FOR...OF
// ==========================================================

// for...of → gets the VALUES.
// WHY: We directly want each subject.
for (let subject of subjects) {

    console.log("Learning:", subject);
}


// ==========================================================
// 12. FOR...IN
// ==========================================================

// for...in → gets the KEYS / INDEXES.
// WHY: We want to know the index of each subject.
for (let index in subjects) {

    console.log("Index:", index);
}


// ==========================================================
// 13. CLASS
// ==========================================================

// Class → blueprint.
// WHY: We can create many Student objects using the same
// structure and methods.
class StudentAccount {

    // Class variable
    name: string;
    age: number;

    // ------------------------------------------------------
    // CONSTRUCTOR
    // ------------------------------------------------------

    // Constructor → runs automatically when object is created.
    // WHY: It initializes the student's name and age.
    constructor(name: string, age: number) {

        this.name = name;
        this.age = age;
    }


    // ------------------------------------------------------
    // METHOD
    // ------------------------------------------------------

    // Method → function inside a class.
    // WHY: StudentAccount needs an action to display details.
    displayStudent(): void {

        console.log("Name:", this.name);
        console.log("Age:", this.age);
    }
}


// ==========================================================
// 14. OBJECT FROM CLASS
// ==========================================================

// new → creates an object from a class.
// WHY: StudentAccount is only a blueprint.
// We need an actual student object.
let account = new StudentAccount("Ravi", 20);

account.displayStudent();


// ==========================================================
// 15. ACCESS MODIFIERS
// ==========================================================

class BankAccount {

    // public → can be accessed outside the class.
    public accountName: string;

    // private → only this class can access it.
    private balance: number;

    // protected → this class and child classes can access it.
    protected bankName: string;

    constructor(
        accountName: string,
        balance: number,
        bankName: string
    ) {

        this.accountName = accountName;
        this.balance = balance;
        this.bankName = bankName;
    }

    displayBalance(): void {

        // private variable can be used inside the class.
        console.log("Balance:", this.balance);
    }
}

let bank = new BankAccount("Ravi", 5000, "SBI");

console.log(bank.accountName);

// We can call the method.
// The private balance itself cannot be accessed directly.
bank.displayBalance();


// ==========================================================
// 16. INHERITANCE
// ==========================================================

// Parent class
class Animal {

    sound(): void {

        console.log("Animal makes sound");
    }
}


// Child class
// extends → inherits from Animal.
// WHY: Dog can reuse Animal's methods.
class Dog extends Animal {

    bark(): void {

        console.log("Dog barks");
    }
}

let dog = new Dog();

dog.sound(); // inherited from Animal
dog.bark();  // Dog's own method


// ==========================================================
// 17. SET
// ==========================================================

// Set → stores UNIQUE values.
// WHY: If the same subject is added twice,
// Set keeps it only once.
let uniqueSubjects = new Set<string>();

uniqueSubjects.add("JavaScript");
uniqueSubjects.add("TypeScript");
uniqueSubjects.add("JavaScript");

console.log(uniqueSubjects);


// ==========================================================
// 18. MAP
// ==========================================================

// Map → stores KEY + VALUE.
// WHY: We can connect a student's name with their marks.
let studentMarks = new Map<string, number>();

studentMarks.set("Ravi", 90);
studentMarks.set("John", 80);

console.log(studentMarks.get("Ravi"));


// ==========================================================
// 19. TRY / CATCH
// ==========================================================

// try/catch → handles runtime errors.
// WHY: If something fails while the program is running,
// we can handle the error instead of crashing immediately.
try {

    let result = 10 / 0;

    console.log(result);

} catch (error) {

    console.log("Something went wrong:", error);
}


// ==========================================================
// 20. OPERATORS
// ==========================================================

let marks = 80;

// Arithmetic operators
let addition = marks + 10;
let subtraction = marks - 10;
let multiplication = marks * 2;
let division = marks / 2;
let remainder = marks % 3;


// Comparison
console.log(marks === 80);
console.log(marks == 80);


// Logical operators
let active = true;
let age = 20;

console.log(active && age >= 18);
console.log(active || age < 18);
console.log(!active);


// Assignment operators
let score = 50;

score += 10; // 60
score -= 5;  // 55