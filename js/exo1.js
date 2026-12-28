// Exo 1 : compteur de clics
// Au clic sur le bouton, on incrémente le compteur affiché dans #counter.
const button = document.getElementById('button');
const counter = document.getElementById('counter');

let count = 0;

button.addEventListener('click', () => {
  count += 1;
  counter.textContent = count;
});
