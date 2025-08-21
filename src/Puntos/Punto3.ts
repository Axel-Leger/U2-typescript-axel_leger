// Crea una interfaz Person 
// con las propiedades firstName (string) y lastName (string). 
// Declara una variable person de tipo Person y asígnale un objeto con tu nombre y apellido.


interface Person {
    firstName: string;
    lastName:string
}

const person : Person = {
    firstName: "Axel",
    lastName:"Leger"
}

function Person(){
    console.log(person);
    console.log(person.firstName);
    console.log(person.lastName);     
}

export = Person

