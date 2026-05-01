const selectedPayment = localStorage.getItem('selectedPayment') || 'cash';

function updatePaymentDisplay() {
    const paymentText = selectedPayment === 'cash' ? '🚚 Cash on Delivery' : '📱 UPI';
    document.getElementById('selectedPaymentDisplay').textContent = paymentText;
}

function confirmDetails() {
    const name = document.getElementById('customerName').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();

    if (!name || !address || !phone) {
        alert('Please enter your name, address, and phone number.');
        return;
    }

    const customerDetails = {
        name,
        address,
        phone
    };

    localStorage.setItem('customerDetails', JSON.stringify(customerDetails));
    window.location.href = 'bill.html';
}

function goBackToCart() {
    window.location.href = 'cart.html';
}

window.onload = updatePaymentDisplay;