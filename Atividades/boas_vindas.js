function mensagem(hora, nome){

    if(hora >= 5 && hora <= 12){
        console.log("Bom Dia!, " + nome);
    } else if (hora > 12 && hora <= 18) {
        console.log("Bom Tarde!, " + nome);
    } else {
        console.log("Boa Noite!, " + nome)
    }
}

//    Hora(0 até 23), Nome
mensagem(11, "Gustavo");