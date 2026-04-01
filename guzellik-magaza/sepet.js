document.addEventListener('DOMContentLoaded', function() {
    renderCart();
});

// Sepeti ekrana bas
function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const itemsDiv = document.getElementById('cartItems');
    const totalDiv = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('checkoutBtn');
    
    if (cart.length === 0) {
        itemsDiv.innerHTML = `
            <div style="text-align:center; padding: 4rem 2rem; color: #666;">
                <i class="fas fa-shopping-cart" style="font-size: 4rem; margin-bottom: 1rem; color: #ddd;"></i>
                <h2>Sepetiniz Boş</h2>
                <p>Ürünleri <a href="urunler.html">buradan</a> inceleyin</p>
            </div>
        `;
        totalDiv.textContent = 'Toplam: 0₺';
        checkoutBtn.style.display = 'none';
        return;
    }
    
    itemsDiv.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h3>${item.name}</h3>
                <p>${item.price.toLocaleString()}₺ x ${item.quantity}</p>
            </div>
            <div style="text-align: right;">
                <div style="font-size: 1.4rem; font-weight: 700; color: #ff6b9d; margin-bottom: 0.5rem;">
                    ${(item.price * item.quantity).toLocaleString()}₺
                </div>
                <button onclick="removeItem(${item.id})" class="remove-btn">
                    <i class="fas fa-trash"></i> Kaldır
                </button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalDiv.textContent = `Toplam: ${total.toLocaleString()}₺`;
    checkoutBtn.style.display = 'block';
}

// Ürünü sepette sil
function removeItem(productId) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

// Siparişi tamamla
function completeOrder() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) return;
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (confirm(`Toplam ${total.toLocaleString()}₺ tutarında ${cart.length} ürün sipariş edilecek. Onaylıyor musunuz?`)) {
        localStorage.removeItem('cart');
        alert('🎉 Tebrikler! Siparişiniz alındı. En kısa sürede kargoya verilecektir. ❤️');
        window.location.href = 'index.html';
    }
}