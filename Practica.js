let numeroPar = [2, 4, 6, 8];
function sumararray(numeroPar) {
    let suma = 0;
    for (let i = 0; i < numeroPar.length; i++) {
        suma += numeroPar[i];
    }
    return suma;
}
console.log(sumararray(numeroPar));