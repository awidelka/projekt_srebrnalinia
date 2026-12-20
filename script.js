'use strict';

/* Przycisk rozwijanego menu sklepu: Enter działa natywnie, Spacja jak na przycisku. */
const shopMenuToggle = document.querySelector('#shopMenuToggle');
if (shopMenuToggle) {
  shopMenuToggle.addEventListener('keydown', event => {
    if (event.key === ' ') {
      event.preventDefault();
      if (!event.repeat) shopMenuToggle.click();
    }
  });
}

/* SKLEP — przykładowy katalog, bez backendu. */
const shopProducts = [{"id":"aura","legacy":"produkt-kolczyki","name":"Kolczyki Aura","cat":"kolczyki","typ":"kola","feature":"minimal","price":139,"regular":null,"badge":"Bestseller","rating":"4,8","reviews":24,"image":"blog-kolczyki.webp","alt":"Srebrne kolczyki koła Aura na kremowym tle","variants":["15 mm","20 mm","25 mm"],"desc":"Miękkie, zaokrąglone linie i subtelny połysk srebra. Aura to kolczyki, które sprawdzą się zarówno na co dzień, jak i w eleganckich stylizacjach."},{"id":"linia","legacy":"produkt-naszyjnik","name":"Naszyjnik Linia","cat":"naszyjniki","typ":"zawieszki","feature":"minimal","price":159,"regular":null,"badge":"Bestseller","rating":"4,9","reviews":18,"image":"blog-naszyjnik.webp","alt":"Delikatny srebrny naszyjnik Linia na jasnym tle","variants":["40 cm","45 cm","50 cm"],"desc":"Delikatny łańcuszek z oszczędną formą zawieszki. Perfekcyjnie uzupełnia proste sylwetki i świetnie wygląda w warstwowych zestawach."},{"id":"fala","legacy":"produkt-pierscionek","name":"Pierścionek Fala","cat":"pierscionki","typ":"pierscionki","feature":"minimal","price":129,"regular":null,"badge":"Bestseller","rating":"4,9","reviews":16,"image":"blog-pierscionek.webp","alt":"Srebrny pierścionek Fala o płynnej rzeźbiarskiej formie","variants":["12","14","16"],"desc":"Organiczna, płynna forma łapie światło z każdej strony. Wyrazisty detal, który nie potrzebuje dodatkowej oprawy."},{"id":"blask","legacy":"produkt-bransoletka","name":"Bransoletka Blask","cat":"bransoletki","typ":"bransoletki","feature":"minimal","price":119,"regular":149,"badge":"Promocja","rating":"4,7","reviews":12,"image":"blog-bransoletka.webp","alt":"Srebrna bransoletka Blask w jasnej aranżacji","variants":["16 cm","17 cm","18 cm"],"desc":"Subtelna bransoletka ze srebra tworzy delikatny akcent na nadgarstku. Noś ją samodzielnie lub łącz z innymi ulubionymi formami."},{"id":"punkt","legacy":"produkt-punkt","name":"Kolczyki Punkt","cat":"kolczyki","typ":"sztyfty","feature":"minimal","price":89,"regular":null,"badge":"Nowość","rating":"4,8","reviews":9,"image":"sklep-punkt.webp","alt":"Para srebrnych kolczyków sztyftów w formie małych kulek","variants":["3 mm","4 mm","5 mm"],"desc":"Małe srebrne kule o gładkiej powierzchni. Lekki i ponadczasowy detal, idealny do codziennego noszenia."},{"id":"szept","legacy":"produkt-szept","name":"Kolczyki Szept","cat":"kolczyki","typ":"wiszace","feature":"kamien","price":169,"regular":null,"badge":"Nowość","rating":"4,9","reviews":11,"image":"sklep-szept.webp","alt":"Wiszące srebrne kolczyki z jasnymi perłami","variants":["Krótki","Długi"],"desc":"Srebrne zawieszki z jasnym perłowym detalem, który lekko porusza się wraz z Tobą. Uzupełniają zarówno codzienną koszulę, jak i wieczorową sukienkę."},{"id":"luna","legacy":"produkt-luna","name":"Naszyjnik Luna","cat":"naszyjniki","typ":"kamienie","feature":"kamien","price":189,"regular":null,"badge":"Nowość","rating":"4,8","reviews":7,"image":"sklep-luna.webp","alt":"Srebrny naszyjnik z owalnym jasnym kamieniem","variants":["40 cm","45 cm","50 cm"],"desc":"Jasny owalny kamień w prostej srebrnej oprawie nadaje naszyjnikowi miękki, świetlisty charakter."},{"id":"duet","legacy":"produkt-duet","name":"Zestaw Duet","cat":"zestawy","typ":"zestawy","feature":"prezent","price":199,"regular":239,"badge":"Promocja","rating":"4,9","reviews":8,"image":"sklep-duet.webp","alt":"Srebrny naszyjnik z okrągłą zawieszką i kolczyki sztyfty","variants":["40 cm","45 cm","50 cm"],"desc":"Harmonijny zestaw naszyjnika i niewielkich kolczyków. Dwa wyważone detale, które można nosić razem lub osobno."}];
const shopCategories = {"kolczyki": "Kolczyki", "naszyjniki": "Naszyjniki", "pierscionki": "Pierścionki", "bransoletki": "Bransoletki", "zestawy": "Zestawy"};
const shopParams = new URLSearchParams(location.search);
const productHref = product => 'produkt.html?id=' + encodeURIComponent(product.id);
const shopMoney = number => new Intl.NumberFormat('pl-PL', {style:'currency',currency:'PLN'}).format(number);
const shopProduct = id => shopProducts.find(p => p.id === id);
const shopInt = (value, min, max, fallback = min) => {
  const n = Number.parseInt(value,10);
  return Number.isFinite(n) ? Math.min(max,Math.max(min,n)) : fallback;
};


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

const favoriteKey = 'srebrnalinia-favorites';
let favoriteIds = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(favoriteKey) || '[]');
  if (Array.isArray(saved)) favoriteIds = new Set(saved);
} catch (_) { /* Favorites remain available in memory. */ }
const favoriteStatus = document.querySelector('#favoriteStatus');
const favoriteResults = document.querySelector('#favoriteResults');
const favoritesStatus = document.querySelector('#favoritesStatus');
function renderLinks(container, entries) {
  container.replaceChildren();
  entries.forEach(product => {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = productHref(product);
    link.textContent = product.name;
    li.append(link);
    container.append(li);
  });
}
function refreshFavorites() {
  const selected = shopProducts.filter(product => favoriteIds.has(product.legacy));
  renderLinks(favoriteResults, selected);
  favoritesStatus.textContent = selected.length ? 'Wybrane produkty: ' + selected.length : 'Nie masz jeszcze ulubionych produktów.';
  document.querySelectorAll('.favorite-button').forEach(button => {
    const product = shopProduct(button.dataset.productId) || shopProducts.find(p => p.legacy === button.closest('.product-column')?.id);
    if (!product) return;
    const selected = favoriteIds.has(product.legacy);
    button.setAttribute('aria-pressed',String(selected));
    button.setAttribute('aria-label',(selected ? 'Usuń z ulubionych: ' : 'Dodaj do ulubionych: ') + product.name);
  });
}
document.addEventListener('click', event => {
  const button = event.target.closest('.favorite-button');
  if (!button) return;
  const product = shopProduct(button.dataset.productId) || shopProducts.find(p => p.legacy === button.closest('.product-column')?.id);
  if (!product) return;
  const selected = !favoriteIds.has(product.legacy);
  if (selected) favoriteIds.add(product.legacy); else favoriteIds.delete(product.legacy);
  try { localStorage.setItem(favoriteKey,JSON.stringify([...favoriteIds])); } catch (_) {}
  favoriteStatus.textContent = (selected ? 'Dodano: ' : 'Usunięto: ') + product.name;
  refreshFavorites();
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
  const results = shopProducts.filter(product => normalise(product.name).includes(normalise(query)));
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

/* SKLEP — katalog, produkt i ścieżka zamówienia. Wszystkie dane poza istniejącymi ulubionymi są tylko demonstracyjne. */
const shopPut = (id,value) => { const el=document.getElementById(id); if(el) el.textContent=value; };
const shopTypes = {kola:'Kolczyki koła',sztyfty:'Kolczyki sztyfty',zawieszki:'Naszyjniki z zawieszkami',kamienie:'Naszyjniki z kamieniami',wiszace:'Kolczyki wiszące',bransoletki:'Bransoletki srebrne',pierscionki:'Pierścionki',zestawy:'Zestawy'};
function starMarkup(p) {
  return '<span class="shop-rating"><span aria-hidden="true">'+ '<i class="bi bi-star-fill"></i>'.repeat(5)+'</span> <span>'+p.rating+'/5 <span class="shop-muted">('+p.reviews+')</span></span></span>';
}
function priceMarkup(p) {
  return '<span class="product-price">'+shopMoney(p.price)+'</span>'+(p.regular?' <del class="shop-muted">'+shopMoney(p.regular)+'</del>':'');
}
function relatedMarkup(p) {
  return '<div class="col-12 col-md-4 product-column" id="'+p.legacy+'"><article class="card product-card shop-product-card h-100"><div class="product-photo shop-card-photo"><a href="'+productHref(p)+'" class="shop-photo-link" aria-label="'+p.name+'"><img class="img-fluid shop-product-image" src="assets/'+p.image+'" alt="'+p.alt+'" loading="lazy" decoding="async"></a><span class="badge shop-product-badge">'+p.badge+'</span><button type="button" class="favorite-button icon-button" data-product-id="'+p.id+'" aria-pressed="false" aria-label="Dodaj do ulubionych: '+p.name+'"><img src="assets/ulubione.png" alt="Serce" aria-hidden="true"></button></div><div class="card-body d-flex flex-column"><p class="shop-card-category">Srebro 925 · '+shopCategories[p.cat]+'</p><h3 class="card-title"><a href="'+productHref(p)+'">'+p.name+'</a></h3><div class="mb-2">'+priceMarkup(p)+'</div>'+starMarkup(p)+'<a class="btn brand-button shop-card-button mt-auto" href="'+productHref(p)+'">Zobacz szczegóły</a></div></article></div>';
}
const catalog = document.querySelector('#catalogGrid');
if (catalog) {
  const categories = shopParams.getAll('kategoria').filter(key => shopCategories[key]);
  const type = shopTypes[shopParams.get('typ')] ? shopParams.get('typ') : '';
  const min = shopInt(shopParams.get('min'),0,10000,0);
  const max = shopParams.has('max') && shopParams.get('max') !== '' ? shopInt(shopParams.get('max'),0,10000,10000) : 10000;
  const feature = ['minimal','kamien','prezent'].includes(shopParams.get('cecha')) ? shopParams.get('cecha') : '';
  const promo = shopParams.get('promocja') === '1';
  const sort = ['popular','price-asc','price-desc','name'].includes(shopParams.get('sort')) ? shopParams.get('sort') : 'popular';
  const filterForm = document.querySelector('#catalogFilters');
  filterForm.querySelectorAll('input[name="kategoria"]').forEach(input=>input.checked=categories.includes(input.value));
  document.querySelector('#priceMin').value = shopParams.get('min') || '';
  document.querySelector('#priceMax').value = shopParams.get('max') || '';
  document.querySelector('#filterFeature').value=feature;
  document.querySelector('#filterPromo').checked=promo;
  document.querySelector('#catalogSort').value=sort;
  const matching=shopProducts.filter(p=>(!categories.length||categories.includes(p.cat))&&(!type||p.typ===type)&&p.price>=min&&p.price<=max&&(!feature||p.feature===feature)&&(!promo||p.regular));
  if(sort==='price-asc')matching.sort((a,b)=>a.price-b.price);
  if(sort==='price-desc')matching.sort((a,b)=>b.price-a.price);
  if(sort==='name')matching.sort((a,b)=>a.name.localeCompare(b.name,'pl'));
  const allCards=[...catalog.querySelectorAll('.catalog-item')];
  const cards=new Map(allCards.map(el=>[el.dataset.id,el]));
  const totalPages=Math.max(1,Math.ceil(matching.length/6));
  const page=shopInt(shopParams.get('page'),1,totalPages,1);
  allCards.forEach(el=>el.classList.add('d-none'));
  matching.slice((page-1)*6,page*6).forEach(p=>{const el=cards.get(p.id);el.classList.remove('d-none');catalog.append(el);});
  shopPut('catalogCount',matching.length+' '+(matching.length===1?'produkt':matching.length>=2&&matching.length<=4?'produkty':'produktów')+' · oferta demonstracyjna');
  shopPut('catalogHeading',type?shopTypes[type]:promo?'Oferty specjalne':categories.length===1?shopCategories[categories[0]]:'Wszystkie produkty');
  document.querySelector('#catalogEmpty').classList.toggle('d-none',matching.length>0);
  const pagination=document.querySelector('#catalogPagination');
  pagination.replaceChildren();
  function linkToPage(n,label,aria,disabled=false,current=false){
    const li=document.createElement('li');li.className='page-item'+(disabled?' disabled':'')+(current?' active':'');
    const el=document.createElement(disabled?'span':'a');el.className='page-link';el.textContent=label;el.setAttribute('aria-label',aria);
    if(disabled)el.setAttribute('aria-disabled','true');
    else{const q=new URLSearchParams(shopParams);q.set('page',n);el.href='sklep.html?'+q.toString()+'#produkty';}
    if(current)el.setAttribute('aria-current','page');
    li.append(el);pagination.append(li);
  }
  if(matching.length){
    linkToPage(page-1,'‹','Poprzednia strona',page===1);
    for(let n=1;n<=totalPages;n++)linkToPage(n,String(n),'Strona '+n,false,page===n);
    linkToPage(page+1,'›','Następna strona',page===totalPages);
  }
  filterForm.addEventListener('submit',event=>{
    event.preventDefault();
    const q=new URLSearchParams();
    for(const [key,value] of new FormData(filterForm))if(value!=='')q.append(key,value);
    if(sort!=='popular')q.set('sort',sort);
    location.href='sklep.html'+(q.toString()?'?'+q.toString():'')+'#produkty';
  });
  document.querySelector('#catalogSort').addEventListener('change',event=>{
    const q=new URLSearchParams(shopParams);q.set('sort',event.target.value);q.delete('page');
    location.href='sklep.html?'+q.toString()+'#produkty';
  });
}
const detail=document.querySelector('#productDetail');
if(detail){
  const p=shopProduct(shopParams.get('id'))||shopProducts[0];
  const code='SL-'+p.id.toUpperCase();
  shopPut('productName',p.name);shopPut('productCrumb',p.name);shopPut('productCode','Srebro 925 · '+code);
  shopPut('productDescription',p.desc);shopPut('tabDescription',p.desc);shopPut('paramCategory',shopCategories[p.cat]);shopPut('paramVariants',p.variants.join(', '));shopPut('paramCode',code);
  shopPut('tabRating','Przykładowa ocena: '+p.rating+'/5 ('+p.reviews+' opinii).');
  document.querySelector('#productPrice').innerHTML=priceMarkup(p);
  document.querySelector('#productRating').innerHTML=starMarkup(p)+' <span class="shop-muted">opinii demo</span>';
  const main=document.querySelector('#productHero'),thumbMain=document.querySelector('#productThumbMain'),thumbDetail=document.querySelector('#productThumbDetail');
  main.src=thumbMain.src=thumbDetail.src='assets/'+p.image;main.alt=thumbMain.alt=p.alt;thumbDetail.alt='Zbliżenie: '+p.alt;
  detail.querySelectorAll('.product-thumb').forEach(button=>button.addEventListener('click',()=>{
    const view=button.dataset.view;
    detail.querySelectorAll('.product-thumb').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    main.src=view==='gift'?'assets/menu-swieta.webp':'assets/'+p.image;
    main.alt=view==='gift'?'Przykładowa świąteczna oprawa prezentowa marki':p.alt;
    main.classList.toggle('zoom-detail',view==='detail');
    shopPut('galleryCaption',view==='gift'?'Inspiracja prezentowa marki – nie zdjęcie produktu':view==='detail'?'Zbliżenie produktu':'Widok produktu');
  }));
  const variant=document.querySelector('#productVariant'),qty=document.querySelector('#productQuantity'),add=document.querySelector('#addToCart');
  variant.replaceChildren(...p.variants.map((v,i)=>{const o=document.createElement('option');o.value=i;o.textContent=v;return o;}));
  function updateAdd(){
    const q=new URLSearchParams({dodaj:p.id,wariant:variant.value,ilosc:String(shopInt(qty.value,1,20,1))});
    add.href='koszyk.html?'+q.toString();
  }
  variant.addEventListener('change',updateAdd);qty.addEventListener('input',updateAdd);
  add.addEventListener('click',event=>{if(!qty.checkValidity()){event.preventDefault();qty.reportValidity();}});
  updateAdd();
  document.querySelector('#relatedProducts').innerHTML=shopProducts.filter(x=>x.id!==p.id).slice(0,3).map(relatedMarkup).join('');
  refreshFavorites();
  const url='https://awidelka.github.io/projekt_srebrnalinia/';
  document.title=p.name+' – Srebrna Linia';
  document.querySelector('meta[name="description"]').content=p.desc;
  document.querySelector('meta[property="og:title"]').content=document.title;
  document.querySelector('meta[property="og:description"]').content=p.desc;
  document.querySelector('meta[property="og:image"]').content=url+'assets/'+p.image;
  document.querySelector('meta[property="og:url"]').content=url+productHref(p);
  document.querySelector('script[type="application/ld+json"]').textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.name,image:url+'assets/'+p.image,description:p.desc,sku:code,brand:{'@type':'Brand',name:'Srebrna Linia'},offers:{'@type':'Offer',price:p.price.toFixed(2),priceCurrency:'PLN',availability:'https://schema.org/InStock',url:url+productHref(p)}});
}
/* Koszyk demonstracyjny: tylko identyfikatory produktów, warianty i liczba sztuk w URL. Żadnych danych osobowych. */
function readDemoCart(){
  const cart=[];
  const raw=shopParams.has('cart')?shopParams.get('cart'):'aura:0:1,linia:0:1';
  raw.split(',').slice(0,30).forEach(entry=>{
    const [id,v,q]=entry.split(':');const product=shopProduct(id);
    if(!product)return;
    const variant=shopInt(v,0,product.variants.length-1,0),qty=shopInt(q,1,20,1);
    const existing=cart.find(x=>x.id===id&&x.variant===variant);
    if(existing)existing.qty=Math.min(20,existing.qty+qty);
    else cart.push({id,variant,qty});
  });
  const product=shopProduct(shopParams.get('dodaj'));
  if(product){
    const variant=shopInt(shopParams.get('wariant'),0,product.variants.length-1,0),qty=shopInt(shopParams.get('ilosc'),1,20,1);
    const existing=cart.find(x=>x.id===product.id&&x.variant===variant);
    if(existing)existing.qty=Math.min(20,existing.qty+qty);
    else cart.push({id:product.id,variant,qty});
  }
  return cart;
}
function cartLink(page,cart,discount,extra={}){
  const q=new URLSearchParams({cart:cart.map(x=>[x.id,x.variant,x.qty].join(':')).join(',')});
  if(discount)q.set('rabat','1');
  for(const [key,value] of Object.entries(extra))q.set(key,value);
  return page+'?'+q.toString();
}
function totals(cart,discount,shipping){
  const subtotal=cart.reduce((sum,x)=>sum+shopProduct(x.id).price*x.qty,0);
  const deduction=discount?Math.round(subtotal*10)/100:0;
  const delivery=cart.length?shipping:0;
  return {subtotal,deduction,delivery,total:Math.round((subtotal-deduction+delivery)*100)/100};
}
const deliveryPrices={kurier:14.99,paczkomat:12.99,odbior:0};
function setCartBadge(cart,discount){
  const count=cart.reduce((n,x)=>n+x.qty,0);
  shopPut('cartBadge',count);
  const link=document.querySelector('.cart-nav-link');
  if(link){link.setAttribute('aria-label','Koszyk, '+count+' szt.');link.href=cartLink('koszyk.html',cart,discount);}
}
const cartRows=document.querySelector('#cartItems');
if(cartRows){
  const cart=readDemoCart();let discount=shopParams.get('rabat')==='1';
  function drawCart(){
    cartRows.innerHTML=cart.map((x,i)=>{
      const p=shopProduct(x.id);
      return '<tr data-row="'+i+'"><td><div class="d-flex align-items-center gap-3"><img class="cart-thumb" src="assets/'+p.image+'" alt="'+p.alt+'"><div><a class="cart-item-name" href="'+productHref(p)+'">'+p.name+'</a><p class="shop-muted small mb-0">'+p.variants[x.variant]+' · Srebro 925</p></div></div></td><td>'+shopMoney(p.price)+'</td><td><label class="visually-hidden" for="cartQty'+i+'">Liczba sztuk: '+p.name+'</label><input id="cartQty'+i+'" class="form-control cart-qty" type="number" value="'+x.qty+'" min="1" max="20" required></td><td class="cart-row-total">'+shopMoney(p.price*x.qty)+'</td><td><button class="icon-button cart-remove" type="button" aria-label="Usuń" title="Usuń: '+p.name+'"><i class="bi bi-trash" aria-hidden="true"></i></button></td></tr>';
    }).join('');
    document.querySelector('#cartEmpty').classList.toggle('d-none',cart.length>0);
    document.querySelector('.cart-table').classList.toggle('d-none',!cart.length);
    updateCart();
  }
  function updateCart(){
    const t=totals(cart,discount,deliveryPrices.kurier);
    shopPut('cartSubtotal',shopMoney(t.subtotal));shopPut('cartDiscount','−'+shopMoney(t.deduction));shopPut('cartShipping',shopMoney(t.delivery));shopPut('cartTotal',shopMoney(t.total));
    document.querySelector('#cartDiscountRow').classList.toggle('d-none',!discount||!cart.length);
    const link=document.querySelector('#checkoutLink');
    if(cart.length){link.href=cartLink('zamowienie.html',cart,discount);link.removeAttribute('aria-disabled');link.classList.remove('disabled');link.removeAttribute('tabindex');}
    else{link.removeAttribute('href');link.setAttribute('aria-disabled','true');link.classList.add('disabled');link.tabIndex=-1;}
    setCartBadge(cart,discount);
  }
  cartRows.addEventListener('change',event=>{
    const input=event.target.closest('.cart-qty');if(!input)return;
    const row=input.closest('tr'),i=Number(row.dataset.row);
    cart[i].qty=shopInt(input.value,1,20,1);input.value=cart[i].qty;
    row.querySelector('.cart-row-total').textContent=shopMoney(shopProduct(cart[i].id).price*cart[i].qty);
    updateCart();
  });
  cartRows.addEventListener('click',event=>{
    const button=event.target.closest('.cart-remove');if(!button)return;
    const i=Number(button.closest('tr').dataset.row);cart.splice(i,1);drawCart();
    (cartRows.querySelector('.cart-remove')||document.querySelector('#cartEmpty a'))?.focus();
  });
  document.querySelector('#couponForm').addEventListener('submit',event=>{
    event.preventDefault();const code=document.querySelector('#couponCode').value.trim().toUpperCase();
    discount=code==='SREBRO10';shopPut('couponStatus',discount?'Zastosowano przykładowy rabat 10%.':'Nieprawidłowy kod demonstracyjny. Spróbuj SREBRO10.');updateCart();
  });
  drawCart();
}
const orderForm=document.querySelector('#checkoutForm');
if(orderForm){
  const cart=readDemoCart(),discount=shopParams.get('rabat')==='1';
  const items=document.querySelector('#checkoutItems');
  items.replaceChildren(...cart.map(x=>{
    const p=shopProduct(x.id),li=document.createElement('li'),label=document.createElement('span'),value=document.createElement('strong');
    li.className='d-flex justify-content-between gap-2';label.textContent=p.name+' · '+p.variants[x.variant]+' × '+x.qty;value.textContent=shopMoney(p.price*x.qty);li.append(label,value);return li;
  }));
  if(!cart.length){const li=document.createElement('li');li.textContent='Koszyk jest pusty.';items.append(li);}
  const button=document.querySelector('#placeOrder');
  function delivery(){return orderForm.querySelector('input[name="delivery"]:checked')?.value||'kurier';}
  function updateOrder(){
    const choice=delivery(),t=totals(cart,discount,deliveryPrices[choice]);
    shopPut('orderSubtotal',shopMoney(t.subtotal));shopPut('orderDiscount','−'+shopMoney(t.deduction));shopPut('orderShipping',shopMoney(t.delivery));shopPut('orderTotal',shopMoney(t.total));
    document.querySelector('#orderDiscountRow').classList.toggle('d-none',!discount||!cart.length);
    button.href=cartLink('konto.html',cart,discount,{zamowienie:'demo',dostawa:choice});
    if(!cart.length){button.removeAttribute('href');button.setAttribute('aria-disabled','true');button.classList.add('disabled');button.tabIndex=-1;}
    document.querySelector('#backToCart').href=cartLink('koszyk.html',cart,discount);
    setCartBadge(cart,discount);
  }
  orderForm.querySelectorAll('input[name="delivery"]').forEach(radio=>radio.addEventListener('change',updateOrder));
  function validateDemo(event){
    if(!cart.length||!orderForm.reportValidity()){
      event.preventDefault();shopPut('checkoutStatus','Uzupełnij wymagane pola przykładowymi danymi i zaznacz regulamin demonstracyjny.');return false;
    }
    shopPut('checkoutStatus','Dane nie zostaną wysłane.');return true;
  }
  button.addEventListener('click',validateDemo);
  orderForm.addEventListener('submit',event=>{event.preventDefault();if(validateDemo(event)&&button.href)location.href=button.href;});
  updateOrder();
}
const accountOrders=document.querySelector('#accountOrders');
if(accountOrders){
  if(shopParams.get('zamowienie')==='demo'){
    const cart=readDemoCart(),discount=shopParams.get('rabat')==='1',delivery=shopParams.get('dostawa');
    const t=totals(cart,discount,deliveryPrices[delivery]??deliveryPrices.kurier);
    const date=new Intl.DateTimeFormat('pl-PL').format(new Date());
    shopPut('orderAlert','Dziękujemy! Zamówienie demonstracyjne przyjęte. Żadne dane nie zostały zapisane, nie pobrano płatności.');
    const tr=document.createElement('tr');
    const values=['SL/DEMO',date,shopMoney(t.total)];
    values.forEach((value,i)=>{const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';cell.textContent=value;tr.append(cell);});
    const td=document.createElement('td'),badge=document.createElement('span');badge.className='badge shop-order-status';badge.textContent='W realizacji';td.append(badge);tr.append(td);
    const details=document.createElement('td'),link=document.createElement('a');link.className='shop-table-link';link.href='#demoOrderDetails';link.textContent='Szczegóły';details.append(link);tr.append(details);accountOrders.prepend(tr);
    const div=document.createElement('div');div.id='demoOrderDetails';div.className='card shop-account-card mt-3';
    const body=document.createElement('div');body.className='card-body';const h=document.createElement('h3');h.textContent='SL/DEMO';
    const note=document.createElement('p');note.textContent=cart.map(x=>shopProduct(x.id).name+' × '+x.qty).join(', ')+' · Razem '+shopMoney(t.total);body.append(h,note);div.append(body);document.querySelector('#zamowienia').append(div);
    const nav=document.querySelector('.cart-nav-link');shopPut('cartBadge',0);nav.href='koszyk.html?cart=';nav.setAttribute('aria-label','Koszyk, 0 szt.');
  }
  document.querySelector('#accountForm').addEventListener('submit',event=>{event.preventDefault();shopPut('accountStatus','To demonstracja – dane nie zostały zapisane.');});
}
