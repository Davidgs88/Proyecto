const books = [
    {
        id: 1,
        title: "El Hobbit",
        author: "J.R.R. Tolkien",
        price: 22.00,
        // Aquí pones la ruta de tu imagen local o la URL externa
        image: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg" 
    },
    {
        id: 2,
        title: "Cien años de soledad",
        author: "Gabriel García Márquez",
        price: 19.50,
        image: "https://covers.openlibrary.org/b/isbn/9780307474728-L.jpg"
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        price: 18.00,
        image: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg"
    }
];

const bookGrid = document.getElementById('book-grid');

function renderBooks() {
    books.forEach(book => {
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        
        bookCard.innerHTML = `
            <img src="${book.image}" alt="Portada de ${book.title}">
            <h3>${book.title}</h3>
            <p>${book.author}</p>
            <p class="price">$${book.price.toFixed(2)}</p>
            <button onclick="addToCart(${book.id})">Añadir al carrito</button>
        `;
        
        bookGrid.appendChild(bookCard);
    });
}

renderBooks();

function addToCart(bookId) {
    // Buscar el libro por su ID
    const bookToAdd = books.find(book => book.id === bookId);
    
    // Añadirlo al array del carrito
    cart.push(bookToAdd);
    
    // Guardar el carrito actualizado en la memoria del navegador
    localStorage.setItem('bookCart', JSON.stringify(cart));
    
    // Actualizar el contador visual
    updateCartCount();
    alert(`"${bookToAdd.title}" añadido al carrito.`);
}

// Lógica para la página del Carrito
function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const totalPriceElement = document.getElementById('total-price');
    
    if (!cartItemsContainer) return; // Si no estamos en carrito.html, salir

    cartItemsContainer.innerHTML = ''; // Limpiar contenedor
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align:center;">Tu carrito está vacío. ¡Ve al catálogo para añadir algunos libros!</p>';
    } else {
        cart.forEach((item, index) => {
            total += item.price;
            
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <div>
                    <strong>${item.title}</strong> - ${item.author}
                </div>
                <div>
                    <span style="margin-right: 15px; color: var(--primary-color); font-weight: bold;">$${item.price.toFixed(2)}</span>
                    <button class="btn-remove" onclick="removeFromCart(${index})">❌ Quitar</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    totalPriceElement.textContent = total.toFixed(2);
}

function removeFromCart(index) {
    // Quitar 1 elemento en la posición "index"
    cart.splice(index, 1);
    
    // Actualizar la memoria
    localStorage.setItem('bookCart', JSON.stringify(cart));
    
    // Volver a dibujar el carrito y actualizar el contador
    renderCart();
    updateCartCount();
}

// Inicializar la aplicación cuando la página cargue
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount(); // Se ejecuta en todas las páginas
    renderBooks();     // Solo hace efecto en index.html
    renderCart();      // Solo hace efecto en carrito.html
});