// Exo 4 (bonus) : couleurs hexadécimales
const form = document.getElementById('colors-form');
const input = document.getElementById('colors-input');
const errorBox = document.getElementById('colors-error');
const list = document.getElementById('colors-list');

// #FFF (4 caractères) ou #FFFFFF (7 caractères), hexadécimal uniquement
const HEX_COLOR = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const value = input.value.trim();

  if (!HEX_COLOR.test(value)) {
    errorBox.textContent = 'Couleur invalide : utilisez le format #FFF ou #FFFFFF';
    return;
  }

  errorBox.textContent = '';

  const li = document.createElement('li');
  li.textContent = value;
  // Le texte s'affiche dans la couleur saisie
  li.style.color = value;
  list.appendChild(li);

  input.value = '';
});
