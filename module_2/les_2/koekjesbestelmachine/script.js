// Dit totaal blijft bewaard tussen de keren dat je op de knop klikt.
let totaalKoekjes = 0;

// Zoek de knop en het element waarin het resultaat verschijnt.
const bestelKnop = document.getElementById("bestelKnop");
const resultaat = document.getElementById("resultaat");

// Voer deze functie uit wanneer iemand op de knop klikt.
bestelKnop.addEventListener("click", function () {
  const invoer = prompt("Hoeveel koekjes wil je bestellen?");

  // Als de gebruiker op Annuleren klikt, verandert er niets.
  if (invoer === null) {
    return;
  }

  // Zet de ingevoerde tekst om naar een getal.
  const aantal = Number(invoer);

  // Accepteer alleen positieve gehele getallen.
  if (!Number.isInteger(aantal) || aantal <= 0) {
    alert("Vul een positief geheel getal in, bijvoorbeeld 5.");
    return;
  }

  // Tel de nieuwe bestelling bij het totaal op.
  totaalKoekjes = totaalKoekjes + aantal;

  // Toon het nieuwe totaal op de webpagina.
  resultaat.textContent =
    `Totaal besteld: ${totaalKoekjes} koekjes 🍪`;
});
