function muunna(){

    let arvo = document.getElementById("lampotila").value;
    let numero = Number(arvo);

    let tulos = document.getElementById("tulos");

    // virhe: ei numero
    if(isNaN(numero)){
        tulos.textContent = "Virhe: anna numero!";
        return;
    }

    // tarkista absoluuttinen nollapiste
    if(numero < -273.15){
        tulos.textContent = "Virhe: alle absoluuttisen nollapisteen!";
        return;
    }

    let suunta = document.getElementById("suunta").value;

    let vastaus;

    if(suunta === "CF"){
        vastaus = numero * 9/5 + 32;
    } else {
        vastaus = (numero - 32) * 5/9;
    }

    // desimaalit
    let desimaalit = document.querySelector('input[name="desimaalit"]:checked').value;

    vastaus = vastaus.toFixed(desimaalit);

    tulos.textContent = "Tulos: " + vastaus;
}