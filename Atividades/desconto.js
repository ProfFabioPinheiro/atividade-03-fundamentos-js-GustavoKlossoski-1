function calcularDesconto(valor, porcentagem){
    const desconto = (porcentagem/100) * valor;
    const valorFinal = valor - desconto;

    console.log("O valor inicial era: R$ " + valor);
    console.log("O desconto foi de: R$ " + desconto);
    console.log("Valor final: R$ " + valorFinal);
}

calcularDesconto(300, 10);