let persona = {
    nombre: "Tomás",
    edad: 25,
    ocupación: "programador"
};
function mostrarPersona(persona) {
    return persona.nombre + " tiene " + persona.edad + " años y es " + persona.ocupación;
}
console.log(mostrarPersona(persona));