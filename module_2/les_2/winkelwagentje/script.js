let totaal = 0;

function voegToe() {
  const naamVeld = document.getElementById("productNaam");
  const prijsVeld = document.getElementById("productPrijs");

  const naam = naamVeld.value.trim();
  const prijs = Number(prijsVeld.value);

  if (naam === "" || prijsVeld.value === "" || !Number.isFinite(prijs) || prijs <= 0) {
    alert("Vul een productnaam en een geldige prijs groter dan 0 in.");
    return;
  }

  const winkelwagen = document.getElementById("winkelwagen");
  const productRegel = document.createElement("li");
  productRegel.textContent = `${naam} — €${prijs.toFixed(2)}`;
  winkelwagen.appendChild(productRegel);

  totaal += prijs;

  naamVeld.value = "";
  prijsVeld.value = "";
  naamVeld.focus();

  document.getElementById("totaalBedrag").textContent = "";
}

function totaalPrijs() {
  document.getElementById("totaalBedrag").textContent =
    `Totaalbedrag: €${totaal.toFixed(2)}`;
}

function wisWinkelwagen() {
  document.getElementById("winkelwagen").textContent = "";
  document.getElementById("totaalBedrag").textContent = "";
  totaal = 0;
}
