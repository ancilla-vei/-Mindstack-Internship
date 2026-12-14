
// 1. Copying a Number (Primitive Value)

let originalNumber = 10;
let copiedNumber = originalNumber;

copiedNumber = 20;

console.log("Original Number:", originalNumber);
console.log("Copied Number:", copiedNumber);


// 2. Copying an Object (Reference)

let originalObject = {
    name: "Ancilla",
    age: 22
};

let copiedObject = originalObject;

copiedObject.age = 25;

console.log("Original Object:", originalObject);
console.log("Copied Object:", copiedObject);


// 3. Fixing Object Copying Using Spread Operator

let student = {
    name: "Ancilla",
    age: 22
};

let copiedStudent = { ...student };

copiedStudent.age = 25;

console.log("Original Student:", student);
console.log("Copied Student:", copiedStudent);
