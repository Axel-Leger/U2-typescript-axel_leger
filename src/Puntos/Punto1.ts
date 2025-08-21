// Declara una variable age de tipo número y asígnale un valor. 
// Luego, declara una variable name de tipo string y asígnale un valor.

// no me dejo poner variable name por su una palabra reservada

let namePerson:string = "Axel";
let age:number = 20

function SayNameAge(){
    console.log(namePerson,age);
}

export = SayNameAge

// class SayNameAge {
//     namePerson: string;
//     agePerson: number;

//     constructor(namePerson:string, agePerson:number){
//         this.namePerson = namePerson;
//         this.agePerson = agePerson;
//     }

//     decirName(sumaEdad: number){
//         const nuevaEdad = this.agePerson + sumaEdad
//         console.log(`Hola ${this.namePerson} tu edad actual es ${this.agePerson} y tu edad dentro de ${sumaEdad} es ${nuevaEdad} `);
//     }

// }