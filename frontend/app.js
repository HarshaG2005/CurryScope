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
/*const searchButton=document.querySelector('.search-button');
searchButton.addEventListener('click',()=>{
    const searchInput=document.querySelector('#search');
    const query=searchInput.value.trim();
    if(query==''){
        alert('Please enter a search query');
        return;
    }
    fetchSearchResults(query);
})
async function fetchSearchResults(query){
    try{
        const response=await fetch(`/search?q=${encodeURIComponent(query)}&top_k=5`);
        //fetch(`/search?q=${encodeURIComponent(query)}&top_k=5`);
        // if(!response.ok){
        //     throw new Error('Network response was not ok');
        // }
        const data=await response.json();
        console.log('Search results:',data);
        displaySearchResults(data.results);
    }    catch(error){
        console.error('Error fetching search results:',error);
        alert('An error occurred while fetching search results. Please try again later.');
    }   
}function displaySearchResults(results){
    const resultsContainer=document.querySelector('.results-container');
    resultsContainer.innerHTML='';
    if(results.length===0){
        resultsContainer.innerHTML='<p>No results found.</p>';
        return;
    }
    results.forEach(result=>{
        const resultElement=document.createElement('div');
        resultElement.classList.add('result-item');
        resultElement.innerHTML=`
            <a href="${result.url}" target="_blank">
                <h3>${result.title}</h3>
                <img src="${result.img_url}" alt="${result.title}" class="result-image">
            </a> */
        `;
        resultsContainer.appendChild(resultElement);
    });
}
