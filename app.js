let numeroSecreto = Math.floor(Math.random() * 10) + 1;

let intentos = 3;

let numerosUsados = [];

function numeroRepetido(numero, lista) {

  for (let i = 0; i < lista.length; i++) {

    if (numero === lista[i]) {
      return true;
    }

  }

  return false;
}

while (intentos > 0) {

  let numeroUsuario = parseInt(prompt("Ingresa un número del 1 al 10"));

  if (numeroUsuario < 1 || numeroUsuario > 10) {
    alert("Número fuera de rango");
    continue;
  }

  if (numeroRepetido(numeroUsuario, numerosUsados)) {
    alert("Ya usaste ese número");
    continue;
  }

  numerosUsados.push(numeroUsuario);

  if (numeroUsuario === numeroSecreto) {

    alert("¡Adivinaste el número!");
    intentos = 0;

  } else {

    intentos--;
    alert("Incorrecto. Intentos restantes: " + intentos);

  }

}

if (intentos === 0) {
  alert("El número era: " + numeroSecreto);
}