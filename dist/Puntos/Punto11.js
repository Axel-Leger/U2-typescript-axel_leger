"use strict";
// Crea una interfaz Shape que tenga un método area() que devuelve un número. 
// Luego, crea una clase Circle que implemente esta interfaz y calcule el área de un círculo. 
class Circle {
    radius;
    constructor(radius) {
        this.radius = radius;
    }
    area() {
        return Math.PI * this.radius * this.radius;
    }
}
module.exports = Circle;
//# sourceMappingURL=Punto11.js.map