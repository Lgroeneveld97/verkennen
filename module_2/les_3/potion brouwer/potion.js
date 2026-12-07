function brew() {
  const wizardName = document.getElementById("wizardName").value.trim();
  const numberInput = document.getElementById("magicNumber").value;
  const magicNumber = Number(numberInput);
  const hasMoonflower = document.getElementById("moonflower").checked;
  const result = document.getElementById("result");

  if (wizardName === "" || numberInput === "") {
    result.textContent = "Fout: vul zowel je naam als een getal in.";
  } else if (magicNumber === 7 && hasMoonflower) {
    result.textContent = `Gelukt, ${wizardName}! Je toverdrank is gebrouwen.`;
  } else {
    result.textContent = `Helaas, ${wizardName}: het drankje is mislukt.`;
  }
}