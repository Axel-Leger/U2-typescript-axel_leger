// Modifica la clase Car para que la propiedad make sea privada.
//  Añade un método getMake() que devuelva el valor de make.


class Car9 {
    private make: string;

    constructor(make: string) {
        this.make = make;
    }

    drive() {
        console.log(`Driving a [${this.make}]`);
    }

    getMake(): string {
        return this.make;
    }
}

export = Car9