"use strict";
// Abstract base class
class Shape {
}
// Circle class
class Circle extends Shape {
    radius;
    constructor(radius) {
        super();
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
}
// Rectangle class
class Rectangle extends Shape {
    length;
    width;
    constructor(length, width) {
        super();
        this.length = length;
        this.width = width;
    }
    area() {
        return this.length * this.width;
    }
}
// Create objects
const circle = new Circle(5);
const rectangle = new Rectangle(10, 5);
// Store objects in an array
const shapes = [circle, rectangle];
// Print area
for (const shape of shapes) {
    console.log("Area:", shape.area());
}
