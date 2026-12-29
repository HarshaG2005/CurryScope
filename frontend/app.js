const form = document.querySelector('#search-form');
const input = document.querySelector('#search');
const statusEl = document.querySelector('#status');
const results = document.querySelector('#results');
let latest = 0;

async function runSearch(query) {
  const id = ++latest;
  results.replaceChildren();
  statusEl.textContent = 'Searching…';
  history.replaceState(null, '', `?q=${encodeURIComponent(query)}`);
  try {
    const response = await fetch(`/search?q=${encodeURIComponent(query)}&top_k=12`);
    if (!response.ok) throw new Error(response.status);
    const data = await response.json();
    if (id !== latest) return;
    statusEl.textContent = data.results.length
      ? `Recipes for “${query}”`
      : `No recipes for “${query}”. Try one of the examples above.`;
    results.append(...data.results.map(card));
  } catch (error) {
    console.error(error);
    if (id === latest) statusEl.textContent = 'Search didn’t work. Please try again.';
  }
}

function card(recipe) {
  const link = document.createElement('a');
  link.className = 'card';
  link.href = recipe.url;
  link.target = '_blank';
  link.rel = 'noopener';
  let picture = document.createElement('div');
  picture.className = 'noimg';
  if (recipe.img_url) {
    picture = document.createElement('img');
    picture.src = recipe.img_url;
    picture.alt = '';
    picture.loading = 'lazy';
  }
  const title = document.createElement('h2');
  title.textContent = recipe.title;
  link.append(picture, title);
  return link;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (query) runSearch(query);
  else input.focus();
});

document.querySelectorAll('.examples button').forEach((button) => {
  button.addEventListener('click', () => {
    input.value = button.textContent;
    runSearch(input.value);
  });
});

const initial = new URLSearchParams(location.search).get('q');
if (initial) { input.value = initial; runSearch(initial); }
