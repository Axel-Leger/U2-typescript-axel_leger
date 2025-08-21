
// Modifica la interfaz Person del ejercicio anterior para que la propiedad lastName sea opcional. 
// Declara un objeto que solo incluya firstName.

interface Person {
    firstName: string;
    lastName?:string
}

const person : Person = {
    firstName: "Axel",
}

function PersonFunftion(){
    console.log(person);
    console.log(person.firstName);  
}

export = PersonFunftion
