let cart = [];

function addToCart(name, price) {

    const existing =
        cart.find(item => item.name === name);

    if (existing) {

        existing.qty++;

    } else {

        cart.push({
            name,
            price,
            qty: 1
        });

    }

    renderCart();
}

function renderCart() {

    const cartItems =
        document.getElementById("cart-items");

    const totalText =
        document.getElementById("total");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.qty;

        cartItems.innerHTML += `
            <p>
            ${item.name}
            x${item.qty}
            </p>
        `;
    });

    totalText.innerHTML =
        `Total: Rp${total.toLocaleString("id-ID")}`;
}

function checkoutWA() {

    if (cart.length === 0) {

        alert("Keranjang masih kosong");
        return;
    }

    let message =
        `Halo Sumsumoo,

Saya ingin memesan:

`;

    let total = 0;

    cart.forEach(item => {

        message +=
            `• ${item.name} x${item.qty}\n`;

        total +=
            item.price * item.qty;
    });

    message +=
        `\nTotal : Rp${total.toLocaleString("id-ID")}`;

    const phone =
        "6281283892325";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}