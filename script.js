alert("Boas-vindas");

let nomeJogador = prompt("Digit seu nome");

let querJogar = confirm("Deseja jogar?")

if(querJogar) {

    alert("Boa Sorte, " + nomeJogador);

    const numeroSecreto = 7;

    let numeroDigitado = prompt("digite um numero");

    if(numeroSecreto == numeroDigitado); {
        alert("Parabéns, você acertou");
    }   
} else {

    alert("Que pena! Até a próxima");

}

