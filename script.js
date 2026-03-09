let totaleAttuale = 0;

function aggiungiProdotto() {
    let nome = document.getElementById("nomeProdotto").value;
    let prezzoTesto = document.getElementById("prezzoProdotto").value;
    let prezzo = parseFloat(prezzoTesto);

    if (nome == "" || isNaN(prezzo)) {
        alert("TI SEI DIMENTICATO DEI DATI BELL*");
        return;
    }

    let riga = document.createElement("li");
    riga.innerHTML = nome + " - €" + prezzo;

    let casella = document.createElement("input");
    casella.type = "checkbox";

    casella.onclick = function() {
        if (casella.checked == true) {
            totaleAttuale = totaleAttuale + prezzo;
        } else {
            totaleAttuale = totaleAttuale - prezzo;
        }
        document.getElementById("totale").innerText = totaleAttuale;
    };

    riga.appendChild(casella);
    document.getElementById("listaCarrello").appendChild(riga);

    document.getElementById("nomeProdotto").value = "";
    document.getElementById("prezzoProdotto").value = "";
}