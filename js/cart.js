const Cart = {
    STORAGE_KEY: 'cafe_cart',

    getItems() {
        const items = localStorage.getItem(this.STORAGE_KEY);
        return items ? JSON.parse(items) : [];
    },

    saveItems(items) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(items));
    },

    addItem(item) {
        const items = this.getItems();
        const existing = items.find(i => i.id === item.id);

        if (existing) {
            existing.quantity += 1;
        } else {
            items.push({ ...item, quantity: 1 });
        }

        this.saveItems(items);
        this.updateCartCount();
    },

    removeItem(itemId) {
        const items = this.getItems().filter(i => i.id !== itemId);
        this.saveItems(items);
        this.updateCartCount();
    },

    updateQuantity(itemId, quantity) {
        const items = this.getItems();
        const item = items.find(i => i.id === itemId);

        if (item) {
            if (quantity <= 0) {
                this.removeItem(itemId);
            } else {
                item.quantity = quantity;
                this.saveItems(items);
            }
        }

        this.updateCartCount();
    },

    getCount() {
        const items = this.getItems();
        return items.reduce((sum, item) => sum + item.quantity, 0);
    },

    updateCartCount() {
        const countElement = document.getElementById('cart-count');
        if (countElement) {
            countElement.textContent = this.getCount();
        }
    },

    getSubtotal() {
        const items = this.getItems();
        return items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    },

    getTax() {
        return this.getSubtotal() * 0.08;
    },

    getTotal() {
        return this.getSubtotal() + this.getTax();
    },

    clear() {
        localStorage.removeItem(this.STORAGE_KEY);
        this.updateCartCount();
    }
};

function renderCart() {
    const container = document.getElementById('cart-content');
    if (!container) return;

    const items = Cart.getItems();
    if (items.length === 0) {
        container.innerHTML = `
            <div class="glass rounded-3xl p-6 sm:p-8 md:p-12 text-center">
                <div class="relative block md:inline-block mb-4 sm:mb-6 mx-auto">
                    <span class="text-6xl sm:text-7xl block">🛒</span>
                </div>
                <h2 class="text-xl sm:text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-2 sm:mb-3">سبد خرید خالی است</h2>
                <p class="text-[var(--text-secondary)] text-sm sm:text-base md:text-lg mb-6 sm:mb-8">هنوز آیتمی اضافه نکرده‌اید.</p>
                <a href="index.html" class="glass-btn inline-block py-3 sm:py-4 px-6 sm:px-8 rounded-2xl text-[var(--text-primary)] font-semibold text-sm sm:text-base md:text-lg">
                    مشاهده منو
                </a>
            </div>
        `;
        Cart.updateCartCount();
        return;
    }

    container.innerHTML = `
        <div class="glass rounded-2xl overflow-hidden p-4">
            ${items.map(item => `
                <div class="cart-item flex items-start sm:items-center gap-4 p-3 sm:p-4 border-b border-white/10 last:border-b-0">
                    <div class="text-4xl sm:text-5xl flex-shrink-0">${item.emoji}</div>
                    <div class="flex-1 min-w-0">
                        <h3 class="font-semibold text-[var(--text-primary)] text-sm sm:text-base md:text-lg">${item.name}</h3>
                        <p class="text-[var(--text-secondary)] text-xs sm:text-sm line-clamp-2">${item.description}</p>
                        <p class="text-coffee-400 font-semibold mt-1 text-xs sm:text-sm">$${item.price.toFixed(2)}</p>
                    </div>
                    <div class="flex flex-col items-center gap-2">
                        <div class="flex items-center gap-2">
                            <button class="glass-btn px-2 py-1 rounded" onclick="Cart.updateQuantity('${item.id}', ${Math.max(0, item.quantity - 1)}); renderCart();">-</button>
                            <div class="px-3 py-1 bg-white/5 rounded">${item.quantity}</div>
                            <button class="glass-btn px-2 py-1 rounded" onclick="Cart.updateQuantity('${item.id}', ${item.quantity + 1}); renderCart();">+</button>
                        </div>
                        <button class="glass-btn w-10 h-10 bg-red-500/30 hover:bg-red-500/50 rounded-full flex items-center justify-center text-white" onclick="Cart.removeItem('${item.id}'); renderCart();">🗑️</button>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="glass p-4 rounded-2xl">
                <h4 class="font-semibold mb-2">خلاصه سفارش</h4>
                <div class="flex justify-between"><span>میان‌جمع</span><span>$${Cart.getSubtotal().toFixed(2)}</span></div>
                <div class="flex justify-between"><span>مالیات</span><span>$${Cart.getTax().toFixed(2)}</span></div>
                <div class="flex justify-between font-bold mt-2"><span>جمع کل</span><span>$${Cart.getTotal().toFixed(2)}</span></div>
            </div>
            <div class="glass p-4 rounded-2xl flex flex-col justify-center">
                <button class="glass-btn w-full py-3 bg-green-500/30 hover:bg-green-500/50 rounded-xl font-semibold">تکمیل سفارش</button>
                <button onclick="Cart.clear(); renderCart();" class="glass-btn w-full mt-3 py-2 bg-red-500/30 hover:bg-red-500/50 rounded-xl font-semibold">پاک کردن سبد</button>
            </div>
        </div>
    `;

    Cart.updateCartCount();
}

window.renderCart = renderCart;
