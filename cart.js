let cart = JSON.parse(localStorage.getItem('cart')) || [];
let total = 0;

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total');
    
    cartItems.innerHTML = '';
    total = 0;
    
    cart.forEach((cartItem, index) => {
        const li = document.createElement('li');
        li.style.display = 'flex';
        li.style.justifyContent = 'space-between';
        li.style.alignItems = 'center';
        li.style.padding = '1rem';
        li.style.marginBottom = '0.5rem';
        li.style.backgroundColor = 'rgba(221, 160, 221, 0.3)';
        li.style.borderRadius = '8px';
        li.style.border = '1px solid #DA70D6';
        
        const itemText = document.createElement('span');
        itemText.textContent = `${cartItem.item} - ${cartItem.price}`;
        itemText.style.fontWeight = 'bold';
        itemText.style.color = '#333';
        li.appendChild(itemText);
        
        const buttonContainer = document.createElement('div');
        buttonContainer.style.display = 'flex';
        buttonContainer.style.gap = '0.5rem';
        buttonContainer.style.marginLeft = '1rem';
        
        // Add button (smaller)
        const addBtn = document.createElement('button');
        addBtn.textContent = '➕';
        addBtn.style.background = 'linear-gradient(135deg, #00ff7f 0%, #32cd32 100%)';
        addBtn.style.color = 'white';
        addBtn.style.border = 'none';
        addBtn.style.width = '2.6rem';
        addBtn.style.height = '2.6rem';
        addBtn.style.padding = '0';
        addBtn.style.borderRadius = '50%';
        addBtn.style.cursor = 'pointer';
        addBtn.style.fontWeight = 'bold';
        addBtn.style.fontSize = '1.1rem';
        addBtn.style.boxShadow = '0 2px 8px rgba(0, 255, 127, 0.4)';
        addBtn.style.transition = 'all 0.3s ease';
        addBtn.onmouseover = () => {
            addBtn.style.boxShadow = '0 4px 12px rgba(0, 255, 127, 0.6)';
            addBtn.style.transform = 'translateY(-2px)';
        };
        addBtn.onmouseout = () => {
            addBtn.style.boxShadow = '0 2px 8px rgba(0, 255, 127, 0.4)';
            addBtn.style.transform = 'translateY(0)';
        };
        addBtn.onclick = () => addDuplicateItem(index);
        buttonContainer.appendChild(addBtn);
        
        // Remove button (smaller)
        const removeBtn = document.createElement('button');
        removeBtn.textContent = '➖';
        removeBtn.style.background = 'linear-gradient(135deg, #ff6347 0%, #ff0000 100%)';
        removeBtn.style.color = 'white';
        removeBtn.style.border = 'none';
        removeBtn.style.width = '2.6rem';
        removeBtn.style.height = '2.6rem';
        removeBtn.style.padding = '0';
        removeBtn.style.borderRadius = '50%';
        removeBtn.style.cursor = 'pointer';
        removeBtn.style.fontWeight = 'bold';
        removeBtn.style.fontSize = '1.1rem';
        removeBtn.style.boxShadow = '0 2px 8px rgba(255, 99, 71, 0.4)';
        removeBtn.style.transition = 'all 0.3s ease';
        removeBtn.onmouseover = () => {
            removeBtn.style.boxShadow = '0 4px 12px rgba(255, 99, 71, 0.6)';
            removeBtn.style.transform = 'translateY(-2px)';
        };
        removeBtn.onmouseout = () => {
            removeBtn.style.boxShadow = '0 2px 8px rgba(255, 99, 71, 0.4)';
            removeBtn.style.transform = 'translateY(0)';
        };
        removeBtn.onclick = () => removeFromCart(index);
        buttonContainer.appendChild(removeBtn);
        
        li.appendChild(buttonContainer);
        cartItems.appendChild(li);
        total += cartItem.price;
    });
    
    totalSpan.textContent = total.toFixed(2);
}

function addDuplicateItem(index) {
    const item = cart[index];
    cart.push({ item: item.item, price: item.price });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    alert(`Order placed! Total: ${total.toFixed(2)}`);
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCart();
}

function goBack() {
    window.location.href = 'index.html';
}

let selectedPayment = 'cash';

function selectPayment(method) {
    selectedPayment = method;
    const cashBtn = document.getElementById('cashBtn');
    const upiBtn = document.getElementById('upiBtn');
    const paymentDisplay = document.getElementById('paymentDisplay');
    
    if (method === 'cash') {
        cashBtn.style.background = 'linear-gradient(135deg, #90EE90 0%, #32CD32 100%)';
        cashBtn.style.border = '2px solid #228B22';
        cashBtn.style.color = 'white';
        cashBtn.style.boxShadow = '0 2px 8px rgba(0, 255, 127, 0.4)';
        
        upiBtn.style.background = '#E0E0E0';
        upiBtn.style.border = '2px solid #999';
        upiBtn.style.color = '#333';
        upiBtn.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
        
        paymentDisplay.textContent = 'Selected: 🚚 Cash on Delivery';
    } else {
        upiBtn.style.background = 'linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)';
        upiBtn.style.border = '2px solid #0066AA';
        upiBtn.style.color = 'white';
        upiBtn.style.boxShadow = '0 2px 8px rgba(0, 212, 255, 0.4)';
        
        cashBtn.style.background = '#E0E0E0';
        cashBtn.style.border = '2px solid #999';
        cashBtn.style.color = '#333';
        cashBtn.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
        
        paymentDisplay.textContent = 'Selected: 📱 UPI';
    }
}

function placeOrder() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Save payment method so profile page can show it
    localStorage.setItem('selectedPayment', selectedPayment);
    
    // Go to profile details before final bill
    window.location.href = 'profile.html';
}

// Load cart on page load
window.onload = updateCart;