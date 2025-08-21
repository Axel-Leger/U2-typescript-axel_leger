"use strict";
const Car9 = require("./Punto9");
class ElectricCar extends Car9 {
    batteryLife;
    constructor(make, batteryLife) {
        super(make);
        this.batteryLife = batteryLife;
    }
    charge() {
        console.log(`El ${this.getMake()} se esta cargando. bateria: ${this.batteryLife}%`);
    }
}
module.exports = ElectricCar;
//# sourceMappingURL=Punto10.js.map