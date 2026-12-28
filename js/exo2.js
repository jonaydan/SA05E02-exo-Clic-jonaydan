// Exo 2 : sondage
// Deux boutons, chacun avec son propre compteur.
const yesButton = document.getElementById('yes');
const noButton = document.getElementById('no');
const yesCounter = document.getElementById('counter-yes');
const noCounter = document.getElementById('counter-no');

let yesCount = 0;
let noCount = 0;

yesButton.addEventListener('click', () => {
  yesCount += 1;
  yesCounter.textContent = yesCount;
});

noButton.addEventListener('click', () => {
  noCount += 1;
  noCounter.textContent = noCount;
});
