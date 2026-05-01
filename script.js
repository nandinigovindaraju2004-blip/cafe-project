let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = 0;

function addToCart(item, price) {
    cart.push({ item, price });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${item} added to cart!`);
}

function viewCart() {
    window.location.href = 'cart.html';
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total');
    
    cartItems.innerHTML = '';
    total = 0;
    
    cart.forEach((cartItem, index) => {
        const li = document.createElement('li');
        li.textContent = `${cartItem.item} - ${cartItem.price}`;
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.onclick = () => removeFromCart(index);
        li.appendChild(removeBtn);
        cartItems.appendChild(li);
        total += cartItem.price;
    });
    
    totalSpan.textContent = total.toFixed(2);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert(`Order placed! Total: ${total.toFixed(2)}`);
    cart = [];
    updateCart();
}