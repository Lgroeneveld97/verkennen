function checkLevel() {
  const invoer = document.getElementById("score").value.trim();
  const uitvoer = document.getElementById("uitvoer");

  if (invoer === "") {
    uitvoer.textContent = "Ongeldige score";
    return;
  }

  const score = Number(invoer.replace(",", "."));

  if (!Number.isFinite(score) || score < 0 || score > 50) {
    uitvoer.textContent = "Ongeldige score";
  } else if (score >= 0 && score < 10) {
    uitvoer.textContent = "Je bent een beginner";
  } else if (score >= 10 && score <= 20) {
    uitvoer.textContent = "Je bent een gevorderde";
  } else if (score > 20 && score <= 30) {
    uitvoer.textContent = "Je bent een pro!";
  } else if (score > 30 && score <= 50) {
    uitvoer.textContent = "Je bent legend!!!";
  }
}
