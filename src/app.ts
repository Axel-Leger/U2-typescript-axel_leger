import SayNameAge = require("./Puntos/Punto1");
import StatusStinNum = require("./Puntos/Punto2");
import Person = require("./Puntos/Punto3");
import PersonFunftion = require("./Puntos/Punto4");
import Sumar = require("./Puntos/Punto5");
import greet = require("./Puntos/Punto6");
import Car = require("./Puntos/Punto7");
import Car8 = require("./Puntos/Punto8");
import Car9 = require("./Puntos/Punto9");
import ElectricCar = require("./Puntos/Punto10");
import Circle = require("./Puntos/Punto11");


console.log("Punto 1:");
SayNameAge()

console.log(" ");

console.log("Punto 2:");
StatusStinNum()

console.log(" ");

console.log("Punto 3");
Person()

console.log(" ");

console.log("Punto 4");
PersonFunftion()

console.log(" ");

console.log("Punto 5");
Sumar(2,2)

console.log(" ");

console.log("Punto 6");
greet("Axel")

console.log(" ");

console.log("Punto 7");
const auto = new Car
auto.drive()

console.log(" ");

console.log("Punto 8");
const auto2 = new Car8("Toyota");
auto2.drive();

console.log(" ");

console.log("Punto 9");
const auto3 = new Car9("Toyota");
auto3.drive()
console.log(auto3.getMake());

console.log(" ");

console.log("Punto 10");
const myElectricCar = new ElectricCar("Tesla", 80);

myElectricCar.drive();  
myElectricCar.charge(); 

console.log(" ");

console.log("Punto 11");
const myCircle = new Circle(5);
console.log(`Área del círculo: ${myCircle.area()}`);

console.log(" ");

console.log("Punto 12");

console.log(" ");

console.log("Punto 13");

console.log(" ");

console.log("Punto 14");

console.log(" ");

console.log("Punto 15");