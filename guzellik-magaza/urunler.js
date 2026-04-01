// Ürün verileri
const products = [
    {id:1, name:'Hyaluronik Nem Kremi', price:299, icon:'fas fa-magic'},
    {id:2, name:'BB Krem SPF50', price:399, icon:'fas fa-palette'},
    {id:3, name:'Mat Ruj Seti 6’lı', price:249, icon:'fas fa-gem'},
    {id:4, name:'Makyaj Temizleme Suyu', price:189, icon:'fas fa-spray-can'},
    {id:5, name:'Nude Göz Farı Paleti', price:599, icon:'fas fa-eye-dropper'},
    {id:6, name:'Cilt Bakım Ritual Seti', price:799, icon:'fas fa-heart'},
    {id:7, name:'Argan Yağlı Şampuan', price:199, icon:'fas fa-hand-holding-water'},
    {id:8, name:'Dudak Nem Balmı', price:129, icon:'fas fa-kiss-wink-heart'}
];

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    updateCartCount();
});

// Ürünleri ekrana bas
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-icon">
                <i class="${product.icon}"></i>
            </div>
            <h3 class="product-name">${product.name}</h3>
            <div class="product-price">${product.price.toLocaleString()}₺</div>
            <button class="btn-add" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i> Sepete Ekle
            </button>
        </div>
    `).join('');
}

// Ürün sepete ekle
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({...product, quantity: 1});
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('✅ Ürün sepete eklendi!');
}

// Sepet sayısını güncelle
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Bildirim göster
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #27ae60, #2ecc71);
        color: white;
        padding: 1rem 2rem;
        border-radius: 12px;
        font-weight: 500;
        z-index: 9999;
        box-shadow: 0 10px 30px rgba(39,174,96,0.4);
        animation: slideIn 0.4s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 2000);
}