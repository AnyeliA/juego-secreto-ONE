// La variable numeroSecreto de aca es de ambito global
// y puede ser accedida desde cualquier funcion
let numeroSecreto = 0;
let intentos = 0;
//variable arreglo para poder almacenar los numeros secretros y verificar que no se repitan
let listaDeNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);
// Esta funcion asigna un texto a un elemento HTML
// recibe dos parametros: el selector del elemento y el texto a asignar
// no devuelve nada
function asignarTextoElemento(elemento, texto) {
   let elementoHTML = document.querySelector(elemento);
   elementoHTML.innerHTML = texto;
   return;
}

function verificarIntento() {

   let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
   console.log(intentos);
   //Si el usuario ingresa un numero y acierta a la primera se cumple la condicion
   if (numeroDeUsuario === numeroSecreto) {
       asignarTextoElemento("p", `Acertaste el numero en ${intentos} ${intentos === 1 ? "intento" : "intentos"}! El numero secreto era ${numeroSecreto}`);
    //Una vez el usuario alla acertado el numero se habilita el boton de reiniciar
        document.getElementById("reiniciar").removeAttribute("disabled");
       //se cumple la condicion si el usuario ingresa un numero y acierta en el segundo intento
    } else {
       if (numeroDeUsuario > numeroSecreto) {
           asignarTextoElemento("p", "El numero secreto es menor");
        } else {
           asignarTextoElemento("p", "El numero secreto es mayor");
        }
        intentos++;
        limpiarCaja   
    }     
   return;

}
function limpiarCaja() {
    document.getElementById("valorUsuario").value = "";
}

// La variable numeroSecreto de aca es de ambito local
// y solo puede ser accedida desde esta funcion
// pero para tener una buena practica la convertiremos en un return
function generaUnNumeroSecreto() {
 let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;


 // si ya sorteamos todos los numeros mostrar un mensaje
    if (listaDeNumerosSorteados.length == numeroMaximo) {
    asignarTextoElemento("p", "Ya se sortearon todos los numeros posibles");
  
    } else {
    // si el numero generado esta en la lista 
    if (listaDeNumerosSorteados.includes(numeroGenerado)) {
    // volvemos a generar otro numero
    return generaUnNumeroSecreto();
    } else {
    // si no esta en la lista lo agregamos
    listaDeNumerosSorteados.push(numeroGenerado);
    return numeroGenerado;

  }
    }

}
function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego secreto!");
    asignarTextoElemento("p", `Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generaUnNumeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de numeros
    //Generar el numero aleatorio
    //Desabilitar el numero de intentos 
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute("disabled", true);

}

condicionesIniciales();


/*
function mensaje() {
    mensaje = "Hola Mundo";
    console.log(mensaje);
    return;
}
function nombreCompleto(nombre) {
console.log(`Hola ${nombre}`);
    return `Hola ${nombre}`;
}

function promedio(nota1, nota2, nota3) {
    let promedio = (nota1 + nota2 + nota3) / 3;
    console.log("El promedio es: " + promedio);
    return promedio;
}
function numeroMayor(num1, num2) {
    if (num1 > num2) {
        console.log("El numero mayor es: " + num1);
        return num1;
    } else {
        console.log("El numero mayor es: " + num2);
        return num2;
    }
}
function multiplicar(num) {
    let resultado = num * num;
    console.log("El resultado es: " + resultado);
    return resultado;
}
*/