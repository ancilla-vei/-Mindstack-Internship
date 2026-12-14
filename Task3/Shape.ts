
// Abstract base class
abstract class Shape {
    abstract area(): number;
}

// Circle class
class Circle extends Shape {
    private radius: number;

    constructor(radius: number) {
        super();
        this.radius = radius;
    }

    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}

// Rectangle class
class Rectangle extends Shape {
    private length: number;
    private width: number;

    constructor(length: number, width: number) {
        super();
        this.length = length;
        this.width = width;
    }

    area(): number {
        return this.length * this.width;
    }
}

// Create objects
const circle = new Circle(5);
const rectangle = new Rectangle(10, 5);

// Store objects in an array
const shapes: Shape[] = [circle, rectangle];

// Print area
for (const shape of shapes) {
    console.log("Area:", shape.area());
}
