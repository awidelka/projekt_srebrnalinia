'use strict';

const track = document.querySelector('#productTrack');
const gallery = document.querySelector('.product-gallery');
const prev = document.querySelector('.gallery-prev');
const next = document.querySelector('.gallery-next');
const showAll = document.querySelector('#showAll');
const motion = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';

if (track && gallery && prev && next && showAll) {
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
}

const productButtons = [...document.querySelectorAll('.favorite-button')];
const products = productButtons.length ? productButtons.map(button => ({
  name: button.dataset.product,
  id: button.closest('.product-column').id,
  button
})) : [
  {name: 'Kolczyki Aura', id: 'produkt-kolczyki'},
  {name: 'Naszyjnik Linia', id: 'produkt-naszyjnik'},
  {name: 'Pierścionek Fala', id: 'produkt-pierscionek'},
  {name: 'Bransoletka Blask', id: 'produkt-bransoletka'}
];
const favoriteKey = 'srebrnalinia-favorites';
let favoriteIds = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(favoriteKey) || '[]');
  if (Array.isArray(saved)) favoriteIds = new Set(saved);
} catch (_) { /* Favorites remain available in memory. */ }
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
      const card = document.getElementById(product.id);
      if (!card) return;
      event.preventDefault();
      const goToProduct = () => {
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
  const selected = products.filter(product => favoriteIds.has(product.id));
  renderLinks(favoriteResults, selected, 'favoritesModal');
  favoritesStatus.textContent = selected.length ? 'Wybrane produkty: ' + selected.length : 'Nie masz jeszcze ulubionych produktów.';
}
products.forEach(product => {
  if (!product.button) return;
  const initial = favoriteIds.has(product.id);
  product.button.setAttribute('aria-pressed', String(initial));
  if (initial) product.button.setAttribute('aria-label', 'Usuń z ulubionych: ' + product.name);
  product.button.addEventListener('click', () => {
    const selected = product.button.getAttribute('aria-pressed') !== 'true';
    product.button.setAttribute('aria-pressed', String(selected));
    product.button.setAttribute('aria-label', (selected ? 'Usuń z ulubionych: ' : 'Dodaj do ulubionych: ') + product.name);
    if (selected) favoriteIds.add(product.id); else favoriteIds.delete(product.id);
    try { localStorage.setItem(favoriteKey, JSON.stringify([...favoriteIds])); } catch (_) {}
    favoriteStatus.textContent = (selected ? 'Dodano: ' : 'Usunięto: ') + product.name;
    refreshFavorites();
  });
});
refreshFavorites();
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
document.querySelector('#newsletterForm')?.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#newsletterStatus').textContent = 'Dziękujemy! W wersji demonstracyjnej zapis nie został wysłany.';
});


/* BLOG — statyczny szablon wpisu i obsługa parametrów URL. */
const blogArticles = [{"id": "srebro-na-co-dzien", "category": "Stylizacje", "date": "2026-12-19", "minutes": 4, "title": "Jak nosić srebro na co dzień?", "image": "blog-jedwab.webp", "alt": "Modelka w zielonej tkaninie ze srebrną biżuterią", "second": "blog-kolczyki.webp", "secondAlt": "Srebrne kolczyki koła na jasnym tle", "caption": "Proste srebrne koła są naturalnym wyborem do codziennych zestawów.", "teaser": "Czasem jeden drobny detal zmienia całą stylizację. Podpowiadamy, jak tworzyć zestawy, które pasują do Ciebie.", "lead": "Biżuteria nie musi czekać na wyjątkową okazję. Srebrne detale świetnie odnajdują się w codziennym rytmie: od porannej kawy po wieczorne spotkanie.", "section": "Zacznij od jednego detalu", "body": "Jeżeli lubisz proste zestawy, wybierz element, który będzie grał pierwsze skrzypce. Kolczyki koła mogą uzupełnić klasyczną koszulę, a większy pierścionek doda wyrazistości gładkiemu swetrowi. Nie musisz dopasowywać wszystkich dodatków do siebie.", "quote": "Najpiękniejsze zestawy to te, w których czujesz się po prostu sobą.", "sub": "Trzy pomysły na codzienne połączenia", "items": ["Do białej koszuli wybierz niewielkie kolczyki lub cienki naszyjnik.", "Do dzianin zestaw srebrny pierścionek o organicznej formie.", "Do prostego wieczorowego stroju dodaj bransoletkę i jeden wyrazisty element."], "end": "Nie traktuj tych wskazówek jak sztywnych reguł. Eksperymentuj z proporcjami, zestawiaj gładkie formy z fakturą i wracaj do tego, co sprawia Ci przyjemność.", "tags": ["srebro", "stylizacje", "codzienność"]}, {"id": "pielegnacja-srebra", "category": "Pielęgnacja", "date": "2026-12-16", "minutes": 4, "title": "Jak dbać o srebrną biżuterię?", "image": "blog-pierscionek.webp", "alt": "Polerowany srebrny pierścień o płynnej formie", "second": "blog-bransoletka.webp", "secondAlt": "Srebrna bransoletka ułożona na neutralnym tle", "caption": "Przechowuj ulubione dodatki osobno, aby ograniczyć zarysowania.", "teaser": "Zachowaj piękno ulubionych dodatków na dłużej. Wystarczą proste nawyki i odrobina uważności.", "lead": "Ulubiona biżuteria towarzyszy nam w wielu codziennych chwilach. Jej wygląd warto pielęgnować regularnie i delikatnie, dostosowując sposób czyszczenia do materiału i wykończenia.", "section": "Delikatność na pierwszym miejscu", "body": "Po zdjęciu biżuterii odkładaj ją w czyste, suche miejsce. Gdy wymaga czyszczenia, najlepiej kierować się instrukcją producenta; w przypadku kamieni i pozłacanych elementów szczególnie unikaj przypadkowych środków czyszczących.", "quote": "Odrobina uważności pomaga dłużej cieszyć się ulubionymi detalami.", "sub": "Proste nawyki", "items": ["Zdejmuj biżuterię przed użyciem kosmetyków i środków czystości.", "Przechowuj poszczególne elementy oddzielnie.", "Do pielęgnacji wybierz miękką ściereczkę odpowiednią do rodzaju biżuterii."], "end": "Jeśli nie masz pewności, jak zadbać o konkretne wykończenie, skonsultuj się z jubilerem. Ostrożność jest lepsza niż eksperymentowanie z agresywnymi preparatami.", "tags": ["pielęgnacja", "srebro", "przechowywanie"]}, {"id": "prezent-z-znaczeniem", "category": "Prezenty", "date": "2026-12-12", "minutes": 3, "title": "Biżuteria, która mówi więcej niż słowa", "image": "blog-bransoletka.webp", "alt": "Srebrna bransoletka w eleganckiej aranżacji", "second": "blog-naszyjnik.webp", "secondAlt": "Delikatny srebrny naszyjnik na kremowym tle", "caption": "Niewielki detal może mieć własną, osobistą historię.", "teaser": "Nie każdy prezent potrzebuje wielkich słów. Odkryj, jak wybrać biżuterię, która nabierze osobistego znaczenia.", "lead": "Drobne gesty zostają z nami najdłużej. Biżuteria wybrana z myślą o drugiej osobie może przypominać wspólną chwilę albo po prostu być codziennym znakiem bliskości.", "section": "Zastanów się, co sprawia jej radość", "body": "Przyjrzyj się stylowi osoby, którą chcesz obdarować. Jeśli wybiera delikatne dodatki, subtelny naszyjnik może być lepszym pomysłem niż duże, efektowne kolczyki. Najważniejsze jest dopasowanie, nie rozmiar prezentu.", "quote": "Za dobrym prezentem kryje się uważność, nie wielkość opakowania.", "sub": "Jak nadać prezentowi charakter", "items": ["Wybierz formę nawiązującą do wspólnego wspomnienia.", "Dołącz krótką, osobistą wiadomość.", "Zadbaj o opakowanie i przemyśl moment wręczenia."], "end": "Nie musisz szukać idealnego symbolu. Prosty, piękny przedmiot może nabrać znaczenia dzięki temu, od kogo pochodzi i w jakiej chwili został podarowany.", "tags": ["prezenty", "bliskość", "srebro"]}, {"id": "naszyjniki-warstwowo", "category": "Stylizacje", "date": "2026-12-08", "minutes": 4, "title": "Naszyjniki w warstwach – od czego zacząć?", "image": "blog-naszyjnik.webp", "alt": "Srebrny delikatny naszyjnik na kremowym tle", "second": "blog-portret.webp", "secondAlt": "Portret z rzeźbiarskim srebrnym pierścieniem", "caption": "Zestawiaj lekkie formy i mocniejsze akcenty według własnego stylu.", "teaser": "Różne długości, subtelne zawieszki i odrobina przestrzeni. Przygotuj swój pierwszy zestaw warstwowy.", "lead": "Noszenie kilku naszyjników jednocześnie pozwala stworzyć zestaw, którego nie znajdziesz na półce. Dopasuj proporcje do dekoltu i własnych upodobań.", "section": "Różnice tworzą harmonię", "body": "Zacznij od dwóch naszyjników o różnych długościach. Pozwól każdemu z nich pozostać widocznym; przy większej zawieszce drugi element może być prostym łańcuszkiem.", "quote": "Harmonia nie oznacza, że wszystkie elementy muszą być identyczne.", "sub": "Twój pierwszy zestaw", "items": ["Wybierz krótki, prosty łańcuszek jako bazę.", "Dodaj dłuższy naszyjnik z delikatną zawieszką.", "Sprawdź zestaw w ruchu i usuń element, jeśli przeszkadza."], "end": "Zmieniaj naszyjniki w zależności od ubrania i nastroju. Możesz wracać do ulubionej pary albo każdego dnia budować nowe połączenie.", "tags": ["naszyjniki", "stylizacje", "warstwy"]}, {"id": "przechowywanie-bizuterii", "category": "Pielęgnacja", "date": "2026-12-03", "minutes": 3, "title": "Małe sposoby na przechowywanie biżuterii", "image": "blog-kolczyki.webp", "alt": "Srebrne kolczyki koła na kremowym tle", "second": "blog-pierscionek.webp", "secondAlt": "Srebrny pierścionek w minimalistycznej aranżacji", "caption": "Warto wyznaczyć ulubionym dodatkom osobne miejsce.", "teaser": "Porządek w szkatułce pomaga szybciej znaleźć ulubione dodatki. Poznaj praktyczne rozwiązania do domu.", "lead": "Kiedy każda para kolczyków ma swoje miejsce, codzienne wybieranie biżuterii staje się przyjemniejsze. Nie potrzeba rozbudowanego organizera — wystarczy kilka osobnych przestrzeni.", "section": "Wszystko na swoim miejscu", "body": "Rozdziel pierścionki, kolczyki i naszyjniki. Miękkie, osobne przegródki ograniczają ocieranie się elementów, a uporządkowanie według typu pozwala łatwiej zobaczyć, co już masz.", "quote": "Mały porządek w szkatułce to więcej czasu na noszenie biżuterii.", "sub": "Trzy użyteczne rozwiązania", "items": ["Oddziel łańcuszki, aby ograniczyć ich splątywanie.", "Wybierz miękkie przegródki lub woreczki.", "Zostaw osobne miejsce na biżuterię noszoną najczęściej."], "end": "Dopasuj organizację do własnych przyzwyczajeń. Szkatułka ma służyć Tobie, nie wyglądać perfekcyjnie na zdjęciu.", "tags": ["przechowywanie", "pielęgnacja", "porządek"]}, {"id": "uniwersalny-prezent", "category": "Prezenty", "date": "2026-11-29", "minutes": 3, "title": "Uniwersalny prezent – mały przewodnik", "image": "blog-pierscionek.webp", "alt": "Srebrny pierścień o minimalistycznej formie", "second": "blog-bransoletka.webp", "secondAlt": "Srebrna bransoletka w delikatnej aranżacji", "caption": "Przy wyborze prezentu warto wziąć pod uwagę codzienny styl osoby obdarowanej.", "teaser": "Szukasz dodatku, który będzie pasować do wielu okazji? Postaw na prostą formę i indywidualne upodobania.", "lead": "Wybór biżuterii na prezent może wydawać się trudny, zwłaszcza gdy nie znasz dokładnie rozmiaru albo przyzwyczajeń drugiej osoby. Warto zacząć od obserwacji tego, co już lubi nosić.", "section": "Prosta forma, wiele możliwości", "body": "Przy klasycznych stylizacjach sprawdzają się spokojne, nieskomplikowane detale. Jeżeli nie masz pewności co do rozmiaru pierścionka, rozważ kolczyki lub naszyjnik, o ile odpowiadają preferencjom obdarowywanej osoby.", "quote": "Dobrze dobrany prezent ma pasować do życia, a nie tylko do okazji.", "sub": "Przed zakupem sprawdź", "items": ["Jaki rodzaj biżuterii nosi najczęściej.", "Czy preferuje małe, czy bardziej wyraziste formy.", "Czy znasz potrzebny rozmiar i rodzaj zapięcia."], "end": "Jeżeli wątpisz, zapytaj dyskretnie o preferencje. Trafiony prezent jest ważniejszy niż zachowanie całkowitej tajemnicy.", "tags": ["prezenty", "minimalizm", "okazje"]}, {"id": "kolczyki-do-stylu", "category": "Stylizacje", "date": "2026-11-24", "minutes": 3, "title": "Kolczyki dopasowane do Twojego stylu", "image": "blog-portret.webp", "alt": "Portret kobiety prezentującej srebrną biżuterię", "second": "blog-kolczyki.webp", "secondAlt": "Srebrne kolczyki koła", "caption": "Kształt i skala kolczyków nadają stylizacji inny rytm.", "teaser": "Małe koła czy wyraziste kształty? Wybieraj kolczyki, które odpowiadają Twojemu stylowi i rytmowi dnia.", "lead": "Kolczyki są jednym z tych detali, które łatwo zmienić, kiedy chcesz nadać ubraniu inny charakter. Nie ma jednej formy odpowiedniej dla wszystkich — wybierz to, co lubisz nosić.", "section": "Znajdź proporcje, które Ci odpowiadają", "body": "Niewielkie koła często łatwo połączyć z prostymi ubraniami. Większy, rzeźbiarski kształt może stać się centralnym elementem stylizacji. Zwróć też uwagę na wygodę, szczególnie kiedy planujesz nosić kolczyki przez cały dzień.", "quote": "Styl to nie zestaw zasad, tylko sposób wyrażania siebie.", "sub": "Pomysły na trzy okazje", "items": ["Do pracy wybierz wygodny model, który lubisz nosić.", "Na spotkanie dodaj bardziej wyrazisty kształt.", "Na spokojny dzień sięgnij po ulubioną, sprawdzoną parę."], "end": "Baw się kontrastem między ubraniem a biżuterią. Prosty strój może być dobrym tłem dla nieoczywistej formy, a wzorzysty — dla dyskretnego srebrnego detalu.", "tags": ["kolczyki", "stylizacje", "forma"]}, {"id": "wieczorny-rytual", "category": "Pielęgnacja", "date": "2026-11-19", "minutes": 3, "title": "Wieczorny rytuał dla ulubionych dodatków", "image": "blog-bransoletka.webp", "alt": "Srebrna bransoletka na jasnej powierzchni", "second": "blog-naszyjnik.webp", "secondAlt": "Srebrny naszyjnik ułożony na kremowym tle", "caption": "Uporządkuj drobne elementy po zakończonym dniu.", "teaser": "Kilka spokojnych chwil po zdjęciu biżuterii pomaga zadbać o drobne przedmioty i przygotować je na kolejny dzień.", "lead": "Moment odkładania biżuterii może być małą częścią wieczornego rytuału. Uporządkuj dodatki, które nosiłaś w ciągu dnia, i przygotuj miejsce na jutro.", "section": "Odłóż każdy element z osobna", "body": "Nie wrzucaj łańcuszków luzem do jednej przegródki razem z kolczykami. Zamiast tego znajdź dla nich oddzielne miejsca i sprawdź, czy nie wymagają delikatnego oczyszczenia zgodnie z zaleceniami producenta.", "quote": "Dbamy o rzeczy, które lubimy — nawet przez najprostszy codzienny gest.", "sub": "Krótka lista na koniec dnia", "items": ["Zdejmij biżuterię przed wieczorną pielęgnacją.", "Odłóż poszczególne elementy w osobne przegródki.", "Przygotuj zestaw, który chcesz założyć kolejnego dnia."], "end": "Przede wszystkim wybierz rytuał, który będzie łatwy do utrzymania. Regularne, małe działania są lepsze niż skomplikowana rutyna.", "tags": ["pielęgnacja", "codzienność", "srebro"]}, {"id": "prezent-dla-siebie", "category": "Prezenty", "date": "2026-11-14", "minutes": 3, "title": "Biżuteria dla siebie – nie tylko od święta", "image": "blog-jedwab.webp", "alt": "Elegancki portret kobiety w zielonym jedwabiu", "second": "blog-pierscionek.webp", "secondAlt": "Minimalistyczny srebrny pierścionek", "caption": "Wybieraj rzeczy, które mają znaczenie właśnie dla Ciebie.", "teaser": "Nie zawsze potrzebujesz okazji, aby wybrać coś pięknego. Czasem wystarczy drobny gest dla samej siebie.", "lead": "Biżuteria podarowana sobie nie musi oznaczać wielkiego wydarzenia. Może być pamiątką po spokojnym dniu, zamknięciu rozdziału albo po prostu formą docenienia własnego stylu.", "section": "Nie szukaj idealnego powodu", "body": "Wybierz dodatek, do którego będziesz chciała wracać. Zamiast kierować się wyłącznie chwilową modą, zastanów się, jakie kształty sprawiają Ci radość i z jakimi ubraniami chciałabyś je łączyć.", "quote": "Piękno codzienności składa się z małych, osobistych wyborów.", "sub": "Zanim wybierzesz", "items": ["Przypomnij sobie biżuterię, po którą sięgasz najczęściej.", "Zastanów się, czego brakuje w Twoich ulubionych zestawach.", "Wybierz element, który będziesz nosić z przyjemnością."], "end": "Drobny przedmiot może z czasem stać się przypomnieniem o tym, czego dziś potrzebujesz. Warto dać sobie przestrzeń na takie wybory.", "tags": ["prezenty", "dla siebie", "codzienność"]}];
const blogCategoryKeys = { 'Stylizacje': 'stylizacje', 'Pielęgnacja': 'pielegnacja', 'Prezenty': 'prezenty' };
const blogUrl = new URLSearchParams(location.search);
const polishDate = new Intl.DateTimeFormat('pl-PL', {day:'numeric', month:'long', year:'numeric', timeZone:'UTC'});
const normalise = text => text.toLocaleLowerCase('pl').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').trim();
const articleHref = post => 'single.html?post=' + encodeURIComponent(post.id);
const searchTokens = (blogUrl.get('q') || '').trim();
const filterKey = blogUrl.get('kategoria') || '';

const blogPosts = document.querySelector('#blogPosts');
if (blogPosts) {
  const cards = [...blogPosts.querySelectorAll('.blog-post')];
  const matched = cards.filter((card, i) => {
    const post = blogArticles[i];
    const haystack = normalise([post.title, post.teaser, post.category, ...post.tags].join(' '));
    return (!filterKey || card.dataset.category === filterKey) && (!searchTokens || normalise(searchTokens).split(/\s+/).every(word => haystack.includes(word)));
  });
  const pageSize = 6;
  const total = Math.max(1, Math.ceil(matched.length / pageSize));
  const activePage = Math.max(1, Math.min(total, Number.parseInt(blogUrl.get('page'), 10) || 1));
  const start = (activePage - 1) * pageSize;
  cards.forEach(card => card.classList.toggle('d-none', !matched.slice(start, start + pageSize).includes(card)));
  const count = document.querySelector('#blogResultsCount');
  count.textContent = 'Wyniki: ' + matched.length;
  document.querySelector('#blogSearch').value = searchTokens;
  document.querySelector('#blogEmpty').classList.toggle('d-none', matched.length > 0);
  document.querySelector('#journal-list-title').textContent =
    searchTokens ? 'Wyniki wyszukiwania' : (Object.keys(blogCategoryKeys).find(key => blogCategoryKeys[key] === filterKey) || 'Wszystkie wpisy');
  document.querySelectorAll('.journal-categories [data-filter]').forEach(a => {
    const active = a.dataset.filter === filterKey;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'true');
    else a.removeAttribute('aria-current');
  });
  const pagination = document.querySelector('#blogPagination');
  pagination.replaceChildren();
  function pageLink(page, text, label, disabled, current) {
    const li = document.createElement('li');
    li.className = 'page-item' + (disabled ? ' disabled' : '') + (current ? ' active' : '');
    const a = document.createElement(disabled ? 'span' : 'a');
    a.className = 'page-link';
    a.textContent = text;
    if (label) a.setAttribute('aria-label', label);
    if (disabled) a.setAttribute('aria-disabled', 'true');
    else {
      const params = new URLSearchParams();
      if (filterKey) params.set('kategoria', filterKey);
      if (searchTokens) params.set('q', searchTokens);
      params.set('page', page);
      a.href = 'blog.html?' + params + '#lista-wpisow';
    }
    if (current) a.setAttribute('aria-current', 'page');
    li.append(a); pagination.append(li);
  }
  if (matched.length) {
    pageLink(activePage - 1, '‹', 'Poprzednia strona', activePage === 1, false);
    for (let n = 1; n <= total; n++) pageLink(n, String(n), 'Strona ' + n, false, n === activePage);
    pageLink(activePage + 1, '›', 'Następna strona', activePage === total, false);
  }
}

const article = document.querySelector('#journalArticle');
if (article) {
  const post = blogArticles.find(p => p.id === blogUrl.get('post')) || blogArticles[0];
  const idx = blogArticles.indexOf(post);
  const put = (id, value) => { document.getElementById(id).textContent = value; };
  const setImage = (id, file, alt) => {
    const img = document.getElementById(id);
    img.src = 'assets/' + file; img.alt = alt;
  };
  put('articleTitle', post.title);
  put('articleBreadcrumb', post.title);
  put('articleCat', post.category);
  document.getElementById('articleCat').href = 'blog.html?kategoria=' + blogCategoryKeys[post.category] + '#lista-wpisow';
  const date = document.getElementById('articleDate');
  date.setAttribute('datetime', post.date);
  date.textContent = polishDate.format(new Date(post.date + 'T12:00:00Z'));
  put('articleMinutes', post.minutes + ' min czytania');
  setImage('articleImage', post.image, post.alt);
  setImage('articleSecondImage', post.second, post.secondAlt);
  [['articleLead','lead'], ['articleSection','section'], ['articleBody','body'], ['articleQuote','quote'], ['articleSub','sub'], ['articleCaption','caption'], ['articleEnd','end']].forEach(([id,key]) => put(id,post[key]));
  const list = document.getElementById('articleList');
  list.replaceChildren(...post.items.map(text => {
    const li = document.createElement('li'); li.textContent = text; return li;
  }));
  const tags = document.getElementById('articleTags');
  tags.replaceChildren(...post.tags.map(tag => {
    const a = document.createElement('a');
    a.className = 'badge journal-tag';
    a.href = 'blog.html?q=' + encodeURIComponent(tag) + '#lista-wpisow';
    a.textContent = tag;
    return a;
  }));
  const prev = blogArticles[(idx + blogArticles.length - 1) % blogArticles.length];
  const next = blogArticles[(idx + 1) % blogArticles.length];
  document.getElementById('prevArticle').href = articleHref(prev);
  document.getElementById('nextArticle').href = articleHref(next);
  put('prevTitle',prev.title); put('nextTitle',next.title);
  const siteUrl = 'https://awidelka.github.io/projekt_srebrnalinia/';
  const title = post.title + ' – Srebrna Linia';
  document.title = title;
  document.querySelector('meta[name="description"]').content = post.teaser;
  document.querySelector('meta[property="og:title"]').content = title;
  document.querySelector('meta[property="og:description"]').content = post.teaser;
  document.querySelector('meta[property="og:image"]').content = siteUrl + 'assets/' + post.image;
  document.querySelector('meta[property="og:url"]').content = siteUrl + articleHref(post);
  document.querySelector('script[type="application/ld+json"]').textContent = JSON.stringify({
    '@context':'https://schema.org', '@type':'BlogPosting', headline:post.title, description:post.teaser,
    author:{'@type':'Person',name:'Maja Nowak'}, datePublished:post.date,
    image:[siteUrl+'assets/'+post.image,siteUrl+'assets/'+post.second],
    publisher:{'@type':'Organization', name:'Srebrna Linia',url:siteUrl},
    mainEntityOfPage:siteUrl+articleHref(post)
  });
  const commentForm = document.getElementById('commentForm');
  commentForm.addEventListener('submit',event => {
    event.preventDefault();
    const name = document.getElementById('commentName').value.trim();
    const body = document.getElementById('commentText').value.trim();
    if (!name || !body) {
      put('commentStatus','Wpisz imię i treść komentarza.'); return;
    }
    const card = document.createElement('article');
    card.className = 'comment-card';
    const heading = document.createElement('h3');
    heading.textContent = name;
    const time = document.createElement('time');
    time.className = 'blog-meta';
    time.dateTime = new Date().toISOString().slice(0,10);
    time.textContent = polishDate.format(new Date());
    const p = document.createElement('p');
    p.className = 'mb-0';
    p.textContent = body;
    card.append(heading, time, p);
    document.getElementById('commentsList').append(card);
    commentForm.reset();
    put('commentStatus','Komentarz został dodany w tej sesji.');
  });
}
