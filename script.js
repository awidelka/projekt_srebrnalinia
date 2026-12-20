'use strict';

const track = document.querySelector('#productTrack');
const gallery = document.querySelector('.product-gallery');
const prev = document.querySelector('.gallery-prev');
const next = document.querySelector('.gallery-next');
const showAll = document.querySelector('#showAll');
const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

function updateArrows() {
  prev.disabled = track.scrollLeft < 2;
  next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
}
function moveProducts(direction) {
  const width = track.querySelector('.product-column').getBoundingClientRect().width;
  track.scrollBy({ left: direction * width, behavior: motion() });
}
prev.addEventListener('click', () => moveProducts(-1));
next.addEventListener('click', () => moveProducts(1));
track.addEventListener('scroll', updateArrows, { passive: true });
window.addEventListener('resize', updateArrows);
showAll.addEventListener('click', () => {
  const expanded = track.classList.toggle('all-products');
  gallery.classList.toggle('expanded', expanded);
  showAll.setAttribute('aria-expanded', String(expanded));
  showAll.textContent = expanded ? 'Zwiń listę' : 'Zobacz wszystko ›';
  track.scrollLeft = 0;
  updateArrows();
});
updateArrows();

const productButtons = [...document.querySelectorAll('.favorite-button')];
const products = productButtons.map(button => ({
  name: button.dataset.product,
  id: button.closest('.product-column').id,
  button
}));
const favoriteStatus = document.querySelector('#favoriteStatus');
const favoriteResults = document.querySelector('#favoriteResults');
const favoritesStatus = document.querySelector('#favoritesStatus');
function renderLinks(container, entries, modalId) {
  container.replaceChildren();
  entries.forEach(product => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = 'index.html#' + product.id;
    link.textContent = product.name;
    link.addEventListener('click', event => {
      event.preventDefault();
      const goToProduct = () => {
        const card = document.getElementById(product.id);
        card.scrollIntoView({ block: 'center', inline: 'nearest', behavior: motion() });
        card.querySelector('button').focus({ preventScroll: true });
      };
      if (modalId) {
        const modal = document.getElementById(modalId);
        modal.addEventListener('hidden.bs.modal', goToProduct, { once: true });
        bootstrap.Modal.getOrCreateInstance(modal).hide();
      } else {
        searchPanel.addEventListener('hidden.bs.collapse', goToProduct, { once: true });
        closeSearch();
      }
    });
    li.append(link);
    container.append(li);
  });
}
function refreshFavorites() {
  const selected = products.filter(product => product.button.getAttribute('aria-pressed') === 'true');
  renderLinks(favoriteResults, selected, 'favoritesModal');
  favoritesStatus.textContent = selected.length ? 'Wybrane produkty: ' + selected.length : 'Nie masz jeszcze ulubionych produktów.';
}
products.forEach(product => {
  product.button.addEventListener('click', () => {
    const selected = product.button.getAttribute('aria-pressed') !== 'true';
    product.button.setAttribute('aria-pressed', String(selected));
    product.button.setAttribute('aria-label', (selected ? 'Usuń z ulubionych: ' : 'Dodaj do ulubionych: ') + product.name);
    favoriteStatus.textContent = (selected ? 'Dodano: ' : 'Usunięto: ') + product.name;
    refreshFavorites();
  });
});
const searchPanel = document.querySelector('#searchPanel');
const searchInput = document.querySelector('#searchInput');
const searchResults = document.querySelector('#searchResults');
const searchStatus = document.querySelector('#searchStatus');
const searchTriggers = [...document.querySelectorAll('[data-bs-target="#searchPanel"]')];
let lastSearchTrigger = null;

function closeSearch() {
  bootstrap.Collapse.getOrCreateInstance(searchPanel, { toggle: false }).hide();
}
function searchProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase('pl');
  if (!query) {
    searchResults.replaceChildren();
    searchStatus.textContent = '';
    return;
  }
  const results = products.filter(product => product.name.toLocaleLowerCase('pl').includes(query));
  renderLinks(searchResults, results);
  searchStatus.textContent = results.length ? 'Wyniki: ' + results.length : 'Nie znaleziono produktów.';
}
searchTriggers.forEach(trigger => {
  trigger.addEventListener('click', () => { lastSearchTrigger = trigger; });
});
searchInput.addEventListener('input', searchProducts);
searchPanel.addEventListener('shown.bs.collapse', () => {
  searchInput.focus();
  searchProducts();
});
searchPanel.addEventListener('hide.bs.collapse', () => {
  if (searchPanel.contains(document.activeElement)) {
    const trigger = lastSearchTrigger && lastSearchTrigger.getClientRects().length
      ? lastSearchTrigger
      : searchTriggers.find(button => button.getClientRects().length);
    trigger?.focus();
  }
});
searchPanel.querySelector('.search-close').addEventListener('click', closeSearch);
searchPanel.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeSearch();
  }
});
document.querySelector('#newsletterForm').addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletterStatus').textContent = 'Dziękujemy! W wersji demonstracyjnej zapis nie został wysłany.';
});
