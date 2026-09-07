document.addEventListener('DOMContentLoaded', () => {
    const products = Array.from(document.querySelectorAll('.product-item'));
    const container = document.getElementById('productContainer');
    const categoryBtns = document.querySelectorAll('#categoryList button');

    const cartCountNav = document.getElementById('cartCountNav');
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotalElement = document.getElementById('cartTotal');

    let cart = [];
    try {
        cart = JSON.parse(localStorage.getItem('kopiNusantaraCart')) || [];
    } catch (e) {
        cart = [];
    }

    function applyFilters() {
        const searchInput = document.getElementById('searchToko').value.toLowerCase();
        const minPrice = parseInt(document.getElementById('minPrice').value) || 0;
        const maxPrice = parseInt(document.getElementById('maxPrice').value) || Infinity;
        const sortValue = document.getElementById('sortToko').value;
        const activeCategory = document.querySelector('#categoryList .active').getAttribute('data-filter');

        let filteredProducts = products.filter(p => {
            const title = p.querySelector('.product-title').innerText.toLowerCase();
            const price = parseInt(p.getAttribute('data-price'));
            const category = p.getAttribute('data-category');

            const matchSearch = title.includes(searchInput);
            const matchPrice = price >= minPrice && price <= maxPrice;
            const matchCategory = activeCategory === 'all' || category === activeCategory;

            return matchSearch && matchPrice && matchCategory;
        });

        if (sortValue === 'asc') {
            filteredProducts.sort((a, b) => parseInt(a.getAttribute('data-price')) - parseInt(b.getAttribute('data-price')));
        } else if (sortValue === 'desc') {
            filteredProducts.sort((a, b) => parseInt(b.getAttribute('data-price')) - parseInt(a.getAttribute('data-price')));
        }

        container.innerHTML = '';
        if (filteredProducts.length === 0) {
            container.innerHTML = `<div class="col-12 text-center my-5 text-muted"><p>Produk tidak ditemukan dengan kriteria tersebut.</p></div>`;
        } else {
            filteredProducts.forEach(p => container.appendChild(p));
        }
    }

    document.getElementById('searchToko').addEventListener('input', applyFilters);
    document.getElementById('sortToko').addEventListener('change', applyFilters);
    document.getElementById('minPrice').addEventListener('input', applyFilters);
    document.getElementById('maxPrice').addEventListener('input', applyFilters);

    categoryBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            applyFilters();
        });
    });

    const productModal = document.getElementById('productModal');
    let currentProduct = null;

    if (productModal) {
        productModal.addEventListener('show.bs.modal', (event) => {
            const card = event.relatedTarget.closest('.product-card');

            currentProduct = {
                title: card.getAttribute('data-title'),
                price: parseInt(card.getAttribute('data-price')),
                img: card.getAttribute('data-img'),
                desc: card.getAttribute('data-desc')
            };

            document.getElementById('modalTitle').innerText = currentProduct.title;
            document.getElementById('modalDesc').innerText = currentProduct.desc;
            document.getElementById('modalImg').src = currentProduct.img;
            document.getElementById('modalPrice').innerText = 'Rp ' + currentProduct.price.toLocaleString('id-ID');
            document.getElementById('modalQty').value = 1;
        });
    }

    function updateCartUI() {
        localStorage.setItem('kopiNusantaraCart', JSON.stringify(cart));

        let totalItems = 0;
        let totalPrice = 0;
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="text-center text-muted mt-5">Keranjang Anda masih kosong.</p>`;
        } else {
            cart.forEach((item, index) => {
                totalItems += item.qty;
                totalPrice += (item.price * item.qty);

                const itemHTML = `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.title}" class="cart-item-img">
                    <div class="cart-item-info">
                        <p class="cart-item-title">${item.title}</p>
                        <p class="cart-item-price">Rp ${item.price.toLocaleString('id-ID')}</p>
                    </div>
                    <div class="d-flex align-items-center">
                        <button class="btn cart-qty-btn" onclick="changeQty(${index}, -1)">-</button>
                        <input type="text" class="cart-qty-input" value="${item.qty}" readonly>
                        <button class="btn cart-qty-btn" onclick="changeQty(${index}, 1)">+</button>
                        <button class="btn-remove-item ms-2" onclick="removeItem(${index})">&times;</button>
                    </div>
                </div>
                `;
                cartItemsContainer.insertAdjacentHTML('beforeend', itemHTML);
            });
        }

        cartCountNav.innerText = totalItems;
        cartTotalElement.innerText = 'Rp ' + totalPrice.toLocaleString('id-ID');
    }

    window.changeQty = function (index, delta) {
        if (cart[index].qty + delta > 0) {
            cart[index].qty += delta;
        } else {
            cart.splice(index, 1);
        }
        updateCartUI();
    };

    window.removeItem = function (index) {
        cart.splice(index, 1);
        updateCartUI();
    };

    document.getElementById('btnAddToCart').addEventListener('click', () => {
        const qty = parseInt(document.getElementById('modalQty').value) || 1;

        const existingItemIndex = cart.findIndex(item => item.title === currentProduct.title);

        if (existingItemIndex > -1) {
            cart[existingItemIndex].qty += qty;
        } else {
            cart.push({
                title: currentProduct.title,
                price: currentProduct.price,
                img: currentProduct.img,
                qty: qty
            });
        }

        updateCartUI();

        const modalElement = document.getElementById('productModal');
        const modalInstance = bootstrap.Modal.getOrCreateInstance(modalElement);
        modalInstance.hide();

        setTimeout(() => {
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) {
                backdrop.remove();
            }
            document.body.classList.remove('modal-open');
            document.body.style.overflow = '';
            document.body.style.paddingRight = '';
        }, 300);

        const alertBox = document.getElementById('alertCart');
        alertBox.style.display = 'block';
        setTimeout(() => { alertBox.style.display = 'none'; }, 3000);
    });

    document.getElementById('btnClearCart').addEventListener('click', () => {
        if (cart.length > 0 && confirm('Apakah Anda yakin ingin menghapus semua barang dari keranjang?')) {
            cart = [];
            updateCartUI();
        }
    });

    document.getElementById('btnCheckoutWA').addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Keranjang Anda masih kosong!');
            return;
        }

        let waText = `Halo Kedai Kopi Nusantara, saya ingin memesan:\n\n`;
        let totalPrice = 0;

        cart.forEach((item, index) => {
            const subTotal = item.price * item.qty;
            totalPrice += subTotal;
            waText += `${index + 1}. ${item.title} (${item.qty}x) = Rp ${subTotal.toLocaleString('id-ID')}\n`;
        });

        waText += `\n*Total Tagihan: Rp ${totalPrice.toLocaleString('id-ID')}*\n\n`;
        waText += `Mohon info ongkos kirim dan metode pembayarannya. Terima kasih!`;

        const encodedText = encodeURIComponent(waText);
        const waNumber = '6285730565400';

        window.open(`https://wa.me/${waNumber}?text=${encodedText}`, '_blank');
    });

    updateCartUI();
});