import Car9 = require("./Punto9");

class ElectricCar extends Car9 {
    batteryLife: number;

    constructor(make: string, batteryLife: number) {
        super(make); 
        this.batteryLife = batteryLife;
    }

    charge() {
        console.log(`El ${this.getMake()} se esta cargando. bateria: ${this.batteryLife}%`);
    }
}


export = ElectricCar 
