let num = Number(prompt("- Solo numeri - Distributore di bevande --- Inserire ' 1 ' per Acqua / Inserire ' 2 ' per Coca Cola / Inserire ' 3 ' per Birra ---"));
while (num !== 1 && num !== 2 && num !== 3) {
    console.log("Scelta non valida, riprova.");
    num = Number(prompt("- Solo numeri - Distributore di bevande --- Inserire ' 1 ' per Acqua / Inserire ' 2 ' per Coca Cola / Inserire ' 3 ' per Birra ---"));
}

if (num === 1) {
    console.log("E' stata selezionata Acqua");    
}  else if (num ===2) {
    console.log("E' stata selezionata Coca Cola");
} else if (num ===3) {
    console.log("E' stata selezionata Birra");
}

// --- Extra ---
let num_extra = prompt("- Extra - Distributore di bevande --- Inserire - 1 - per Acqua / Inserire - 2 - per Coca Cola / Inserire - 3 - per Birra ---");

while (num_extra !== "1" && num_extra !== "2" && num_extra !== "3") {
    console.log("Scelta non valida, riprova.");
    num_extra = prompt("- Extra - Distributore di bevande --- Inserire - 1 - per Acqua / Inserire - 2 - per Coca Cola / Inserire - 3 - per Birra ---");
}

if (num_extra === "1") {
    console.log("E' stata selezionata Acqua");
} else if ( num_extra === "2") {
    console.log("E' stata selezionata Coca Cola");
} else {
    console.log("E' stata selezionata Birra");
}