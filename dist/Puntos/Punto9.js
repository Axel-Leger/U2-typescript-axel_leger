"use strict";
// Modifica la clase Car para que la propiedad make sea privada.
//  Añade un método getMake() que devuelva el valor de make.
class Car9 {
    make;
    constructor(make) {
        this.make = make;
    }
    drive() {
        console.log(`Driving a [${this.make}]`);
    }
    getMake() {
        return this.make;
    }
}
module.exports = Car9;
//# sourceMappingURL=Punto9.js.map