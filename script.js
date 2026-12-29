const cart = {};

const cartDrawer = document.querySelector('.cart-drawer');
const cartOverlay = document.querySelector('.cart-overlay');
const cartItems = document.querySelector('.cart-items');
const cartEmpty = document.querySelector('.cart-empty');
const cartCount = document.querySelector('.cart-count');
const cartTotal = document.querySelector('.cart-total');
const checkoutButton = document.querySelector('.checkout-button');
const checkoutModal = document.querySelector('.checkout-modal');

function openCart() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    cartOverlay.setAttribute('aria-hidden', 'false');
}

function closeCart() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartOverlay.setAttribute('aria-hidden', 'true');
}

function addToCart(button) {
    const id = button.dataset.id;

    if (cart[id]) {
        cart[id].quantity += 1;
    } else {
        cart[id] = {
            name: button.dataset.name,
            price: Number(button.dataset.price),
            emoji: button.dataset.emoji,
            quantity: 1
        };
    }

    button.classList.add('added');
    button.textContent = 'Added!';

    setTimeout(() => {
        button.classList.remove('added');
        button.textContent = 'Add to Cart';
    }, 900);

    renderCart();
}

function renderCart() {
    cartItems.innerHTML = '';
    let itemCount = 0;
    let total = 0;

    Object.entries(cart).forEach(([id, item]) => {
        itemCount += item.quantity;
        total += item.price * item.quantity;

        const cartItem = document.createElement('div');
        cartItem.className = 'cart-item';
        cartItem.innerHTML = `
            <div class="cart-item-icon" aria-hidden="true">${item.emoji}</div>
            <div>
                <p class="cart-item-name">${item.name}</p>
                <div class="quantity-controls">
                    <button type="button" class="decrease" data-id="${id}" aria-label="Decrease ${item.name} quantity">−</button>
                    <span>${item.quantity}</span>
                    <button type="button" class="increase" data-id="${id}" aria-label="Increase ${item.name} quantity">+</button>
                </div>
            </div>
            <div>
                <button type="button" class="remove-item" data-id="${id}" aria-label="Remove ${item.name}">×</button>
            </div>
        `;
        cartItems.appendChild(cartItem);
    });

    cartCount.textContent = itemCount;
    cartTotal.textContent = `₹${total}`;
    checkoutButton.disabled = itemCount === 0;
    cartEmpty.classList.toggle('hidden', itemCount > 0);
}

function changeQuantity(id, change) {
    if (!cart[id]) return;

    cart[id].quantity += change;

    if (cart[id].quantity <= 0) {
        delete cart[id];
    }

    renderCart();
}

function removeItem(id) {
    delete cart[id];
    renderCart();
}

document.querySelectorAll('.add-button').forEach((button) => {
    button.addEventListener('click', () => {
        addToCart(button);
        openCart();
    });
});

document.querySelector('.cart-button').addEventListener('click', openCart);
document.querySelector('.close-cart').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

cartItems.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    if (button.classList.contains('increase')) {
        changeQuantity(button.dataset.id, 1);
    } else if (button.classList.contains('decrease')) {
        changeQuantity(button.dataset.id, -1);
    } else if (button.classList.contains('remove-item')) {
        removeItem(button.dataset.id);
    }
});

checkoutButton.addEventListener('click', () => {
    if (Object.keys(cart).length === 0) return;

    Object.keys(cart).forEach((id) => delete cart[id]);
    renderCart();
    closeCart();
    checkoutModal.classList.add('open');
    checkoutModal.setAttribute('aria-hidden', 'false');
});

function closeModal() {
    checkoutModal.classList.remove('open');
    checkoutModal.setAttribute('aria-hidden', 'true');
}

document.querySelector('.close-modal').addEventListener('click', closeModal);
document.querySelector('.continue-button').addEventListener('click', closeModal);
checkoutModal.addEventListener('click', (event) => {
    if (event.target === checkoutModal) closeModal();
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
});

mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeCart();
        closeModal();
    }
});

renderCart();
