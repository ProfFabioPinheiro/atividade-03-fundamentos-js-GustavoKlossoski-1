function calcularHipotenusa(cateto1, cateto2){
    const hip = (cateto1*cateto1) + (cateto2*cateto2); 
    const hipotenusa = Math.sqrt(hip);

    console.log("Cateto 1: " + cateto1);
    console.log("Cateto 2: " + cateto2);
    console.log("Hipotenusa: " + hipotenusa);
}

calcularHipotenusa(12,16);