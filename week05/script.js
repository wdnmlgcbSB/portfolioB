// ── Helpers (provided — do not modify) ──────────────────────────────────────
//
// These four functions manage the loading indicator and error panel in index.html.
// Read them now so you know what they do — you will call them in Tasks 3–5.

function showLoading() {
  document.getElementById('loading').style.display = 'flex';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showError(message) {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'block';
  messageEl.textContent  = message;
}

function hideError() {
  const errorEl  = document.getElementById('error');
  const messageEl = document.getElementById('error-message');
  errorEl.style.display  = 'none';
  messageEl.textContent  = '';
}


// ── Task 1 – fetchProducts ──────────────────────────────────────────────────────

async function fetchProducts() {
  const response = await fetch('https://dummyjson.com/products');
  if (!response.ok) {
    throw new Error(`Product request failed (HTTP ${response.status})`);
  }

  const data = await response.json();
  if (!Array.isArray(data.products)) {
    throw new Error('Expected a products array');
  }
  return data.products;
}


// ── Task 2 – displayProducts ────────────────────────────────────────────────────

function displayProducts(products) {
  const container = document.getElementById('product-list');
  container.innerHTML = '';

  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    const title = document.createElement('h2');
    title.className = 'title';
    title.textContent = product.title;

    const category = document.createElement('p');
    category.className = 'category';
    category.textContent = product.category;

    card.appendChild(title);
    card.appendChild(category);
    container.appendChild(card);
  });
}


// ── Tasks 3–5 – loadProducts ────────────────────────────────────────────────────

async function loadProducts() {
  showLoading();
  hideError();
  refreshButton.disabled = true;
  try {
    const products = await fetchProducts();
    displayProducts(products);
  } catch (error) {
    showError('Unable to load products. Check your connection and click Refresh to try again.');
  } finally {
    hideLoading();
    refreshButton.disabled = false;
  }
}

// The module runs after the HTML has been parsed.
const refreshButton = document.getElementById('refresh-btn');
refreshButton.addEventListener('click', loadProducts);
loadProducts();

// Task 6: Add the optional dog viewer inside the existing section.
const dogSection = document.getElementById('dog-section');
const dogButton = document.createElement('button');
dogButton.id = 'fetch-dog-btn';
dogButton.type = 'button';
dogButton.textContent = 'Fetch a dog';

const dogLoading = document.createElement('p');
dogLoading.id = 'dog-loading';
dogLoading.setAttribute('role', 'status');
dogLoading.textContent = 'Loading dog photo…';
dogLoading.hidden = true;

const dogError = document.createElement('p');
dogError.id = 'dog-error';
dogError.setAttribute('role', 'alert');
dogError.hidden = true;

const dogOutput = document.createElement('div');
dogOutput.id = 'dog-output';
dogOutput.setAttribute('aria-live', 'polite');
dogSection.append(dogButton, dogLoading, dogError, dogOutput);

async function fetchDog() {
  const response = await fetch('https://dog.ceo/api/breeds/image/random', {
    cache: 'no-store'
  });
  if (!response.ok) {
    throw new Error(`Dog request failed (HTTP ${response.status})`);
  }
  const data = await response.json();
  if (data.status !== 'success' || !data.message) {
    throw new Error('Missing dog image');
  }
  return data;
}

async function displayDog(data) {
  const imageUrl = new URL(data.message);
  const breed = imageUrl.pathname.split('/breeds/')[1].split('/')[0];
  const caption = document.createElement('p');
  caption.className = 'breed-caption';
  caption.textContent = breed.replaceAll('-', ' ');

  const image = document.createElement('img');
  image.alt = 'Dog breed: ' + caption.textContent;
  image.src = imageUrl.href;

  // Keep the previous photo until its replacement is ready to display.
  await image.decode();
  dogOutput.replaceChildren(caption, image);
}

async function loadDog() {
  dogButton.disabled = true;
  dogError.hidden = true;
  dogLoading.hidden = false;
  try {
    const dog = await fetchDog();
    await displayDog(dog);
  } catch (error) {
    dogError.textContent = 'Unable to load a dog photo. Please try again.';
    dogError.hidden = false;
  } finally {
    dogLoading.hidden = true;
    dogButton.disabled = false;
  }
}

dogButton.addEventListener('click', loadDog);

export { fetchProducts, displayProducts, loadProducts, fetchDog, displayDog, loadDog };



