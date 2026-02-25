fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {
var fetchid = document.getElementById('Container');
var productsCards = "";     
for (var p of data) {
    productsCards += `
        <div class="product-card">
            <p class="title">${p.title}</p>
            <img src="${p.image}" alt="${p.title}" />
            <p class="price">$${p.price}</p>
            <p class="meta"><strong>Description:</strong> ${p.description}</p>
            <p class="meta"><strong>Category:</strong> ${p.category}</p>
            <p class="meta"><strong>Rating:</strong> ${p.rating.rate}</p>
        </div>`;
}

fetchid.innerHTML = productsCards;
})