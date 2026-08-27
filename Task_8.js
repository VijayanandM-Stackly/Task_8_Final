// Target DOM Elements
const gridContainer = document.getElementById('products-grid');
const countDisplay = document.getElementById('product-count');
const categoryContainer = document.getElementById('category-buttons');
const searchInput = document.getElementById('search-input');
const sortAscBtn = document.getElementById('sort-asc');
const sortDescBtn = document.getElementById('sort-desc');




// 1. Fetch & Parse Data
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    allProducts = data;
    displayedProducts = [...data];

    buildCategoryButtons(allProducts);
    renderCards(displayedProducts);
  })
  

// 2. Render Cards using forEach(), slice(), and DOM Creation
function renderCards(products) {
  gridContainer.innerHTML = '';
  countDisplay.textContent = `Total Products: ${products.length}`;

  products.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';

    // Truncate long descriptions to 90 characters
    const shortDesc = item.description.slice(0, 90) + '...';

    card.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <span class="category">${item.category}</span>
      <h4>${item.title}</h4>
      <p class="desc">${shortDesc}</p>
      <p class="price">$${item.price}</p>
      <button class="cart-btn">Add to Cart</button>
    `;

    // Example button event listener
    const addBtn = card.querySelector('.cart-btn');
    addBtn.addEventListener('click', () => {
      alert(`Added to cart: ${item.title}`);
    });

    gridContainer.append(card);
  });
}

// 3. Dynamic Categories using forEach() and filter()
function buildCategoryButtons(products) {
  const categories = ['all', ...new Set(products.map(p => p.category))];
  categoryContainer.innerHTML = '';

  categories.forEach(category => {
    const btn = document.createElement('button');
    btn.textContent = category.charAt(0).toUpperCase() + category.slice(1);
    
    btn.addEventListener('click', () => {
      if (category === 'all') {
        displayedProducts = [...allProducts];
      } else {
        displayedProducts = allProducts.filter(p => p.category === category);
      }
      renderCards(displayedProducts);
    });

    categoryContainer.append(btn);
  });
}

// 4. Real-time Search using includes() and filter()
searchInput.addEventListener('input', () => {
  const keyword = searchInput.value.trim().toLowerCase();
  displayedProducts = allProducts.filter(p => 
    p.title.toLowerCase().includes(keyword)
  );
  renderCards(displayedProducts);
});

// 5. Price Sorting using sort()
sortAscBtn.addEventListener('click', () => {
  displayedProducts.sort((a, b) => a.price - b.price);
  renderCards(displayedProducts);
});

sortDescBtn.addEventListener('click', () => {
  displayedProducts.sort((a, b) => b.price - a.price);
  renderCards(displayedProducts);
});