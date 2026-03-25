function sumar(a,b) {
    return a+b;
}
function esPar(numero) {
    return numero %2 ===0;
}
function restar(a,b) {
    return a-b;
}
function multiplicar (a,b) {
    return a*b;
}
function esMayorA10 (numero) {
    return numero >10;
}

console.log ("suma:", sumar(5,3));
console.log ("¿Es par?", esPar(4));
console.log ("resta:", restar (9,1));
console.log ("multiplicacion:", multiplicar (4,8));
console.log ("¿Este numero es mayor a 10?", esMayorA10(21));