 console.log("Hola desde Javascript");

//Variables
let nombre = "Danilson"; //tipo texto
let edad = 16;         //tipo numerico
var apellido = "Ortiz"; //tipo texto

//Constantes
const ciudad = "San Lorenzo";

console.log("Hola",nombre , apellido, "tu edad es " + edad + " y vives en " + ciudad );

//Tipos de datos
let texto = "Hola "; //Tipo texto (String)
let numero = 10;     //Tipo numerico (Number)
let activo = true;   //Tipo Booleano (Boolean)
let nada = null;    //Tipo nulo      (Null)
let indefinido;    //Tipo indefinido  (Undefined)

//console.log(type(indefinido));

//Arreglos 
let frutas = ["manzana","pera","uva"];
console.log(frutas[2]);

//Objetos
let persona = {
	nombre: "Danilson",
	edad: 30,
	estudiante: true
}
console.log(persona.nombre);

//Operadores
let a = 5, b = 3;
console.log(a + b)
console.log(a - b)
console.log(a * b)
console.log(a / b)
console.log(a % b)

//Condicionales
edad = 18;
let cedula = true;

if ( edad >= 18 ){
	console.log("Eres mayor de edad");
} else {
	console.log("Eres menor de edad");
}

if( edad >= 18 && cedula == true ){
	console.log("Bienvenido al divorcio");
} else {
	console.log("No puedes ingresar al divorcio");
}

let huevos = true;
let pan = false;

if ( huevos == true || pan == true ) {
	console.log("Hay desayuno");
}else {
	console.log("No hay desayuno");
}

//Bucles o ciclos

for (let i = 0; i < 5; i++ ){
	console.log("Contador:" + i);
}

frutas = ["Piña","Guayaba","Mango"];
for(let i = 0; i < frutas.length; i++ ){
	console.log(frutas[i]);
}

for( let fruta of frutas ) {
	console.log(fruta);
}

//Funciones

function saludar( nombre ){
	return "Hola " + nombre;
}

console.log(saludar("Danilson"));


function saludar( nombre ){
	console.log("Hola " + nombre);
}

saludar("Danilson");


//Manipular el DOM
let titulo = document.getElementById("Titulo");
console.log(titulo.textContent);

let parrafos = document.getElementByTagName("p");
for(let parrafo of parrafos){ 
	console.log(parrafo.innerHTML)
}

//Modificar contenido
titulo.text
titulo.style.color = "red" ;

//eventos
let boton = document.getElementById("miBoton");
boton.addEventlistener("clik",() => { 
	alert("¡Boton precionado!");
}); 


let saludarBTN = document.getElementById("saludarBtn");
let tituloSaludo = document.getElementById("titulo-saludo");
let input = document.getElementById("nombre");

saludarBtn.addEventlistener("click",() => { 
		let nombre = input.value;
		tituloSaludo.textContent = "Hola "+ nombre;
});






















