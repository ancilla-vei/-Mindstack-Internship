
// Base class
class Shape {

    area() {
        return 0;
    }
}

// Circle class extending Shape
class Circle extends Shape {

    constructor(radius) {
        super();
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius * this.radius;
    }
}

// Rectangle class extending Shape
class Rectangle extends Shape {

    constructor(length, width) {
        super();
        this.length = length;
        this.width = width;
    }

    area() {
        return this.length * this.width;
    }
}

// Creating shape objects
const circle = new Circle(5);

const rectangle = new Rectangle(10, 5);

// Storing shapes in an array
const shapes = [circle, rectangle];

// Looping through the array
for (const shape of shapes) {

    console.log("Area:", shape.area());

}
