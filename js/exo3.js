// Exo 3 : liste de courses
const form = document.getElementById('shop-item-form');
const input = document.getElementById('shop-item-input');
const list = document.getElementById('shop-items');

form.addEventListener('submit', (event) => {
  // Empêche le rechargement de la page
  event.preventDefault();

  const value = input.value.trim();
  if (!value) {
    console.error('Le champ est vide : entrez un produit.');
    return;
  }

  // Ajoute un <li> avec le produit saisi
  const li = document.createElement('li');
  li.textContent = value;
  list.appendChild(li);

  // Vide le champ pour la saisie suivante
  input.value = '';
});
