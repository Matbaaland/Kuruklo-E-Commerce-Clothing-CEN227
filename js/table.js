// sepet sayfasi yuklenince sepetteki urunleri tablo olarak cizer
document.addEventListener("DOMContentLoaded", function () {
    const cartContainer = document.getElementById("cartContainer");

    // sepeti bastan olusturup ekrana basan fonksiyon
    function renderCart() {
        const cart = getCart();
        cartContainer.innerHTML = "";

        // sepet bossa urunlere don butonu ile bos sepet uyarisi gosterir
        if (cart.length === 0) {
            const empty = document.createElement("div");
            empty.className = "empty-state";
            empty.innerHTML =
                "<p>Your shopping cart is empty.</p><br>" +
                '<a href="index.html" class="btn btn-primary">Browse Products</a>';
            cartContainer.appendChild(empty);
            return;
        }

        // tablo kucuk ekranda yatay kaysin diye wrapper icine konuyo
        const wrapper = document.createElement("div");
        wrapper.className = "table-wrapper";

        const table = document.createElement("table");
        table.className = "data-table";
        table.innerHTML =
            "<thead><tr>" +
            "<th>SKU</th>" +
            "<th>Product</th>" +
            "<th>Color</th>" +
            "<th>Size</th>" +
            "<th>Unit Price</th>" +
            "<th>Quantity</th>" +
            "<th>Subtotal</th>" +
            "<th>Action</th>" +
            "</tr></thead>";

        const tbody = document.createElement("tbody");

        // sepetteki her urun icin tabloya bir satir ekler
        cart.forEach(function (item, index) {
            const product = getProductById(item.productId);
            const inStock = product ? isVariantInStock(product, item.color, item.size) : true;

            const tr = document.createElement("tr");

            // urun kodu hucresi
            const tdSku = document.createElement("td");
            tdSku.textContent = item.sku;
            tr.appendChild(tdSku);

            // tiklaninca urunun detay sayfasina giden urun adi hucresi
            const tdName = document.createElement("td");
            const nameLink = document.createElement("a");
            nameLink.href = "detail.html?id=" + item.productId + "&color=" + encodeURIComponent(item.color);
            nameLink.className = "table-link";
            nameLink.textContent = item.name;
            tdName.appendChild(nameLink);
            tr.appendChild(tdName);

            // kucuk renk karesi ve renk adi
            const tdColor = document.createElement("td");
            const colorWrap = document.createElement("span");
            colorWrap.className = "table-color-item";
            const swatch = document.createElement("span");
            swatch.className = "color-square";
            swatch.style.backgroundColor = getColorHex(item.color);
            const colorLabel = document.createElement("span");
            colorLabel.textContent = item.color;
            colorWrap.appendChild(swatch);
            colorWrap.appendChild(colorLabel);
            tdColor.appendChild(colorWrap);
            tr.appendChild(tdColor);

            // beden hucresi
            const tdSize = document.createElement("td");
            tdSize.textContent = item.size;
            tr.appendChild(tdSize);

            // birim fiyat hucresi
            const tdPrice = document.createElement("td");
            tdPrice.textContent = formatPrice(item.price);
            tr.appendChild(tdPrice);

            // adet artirma azaltma (- / +) butonlari
            const tdQty = document.createElement("td");
            const qtyControl = document.createElement("div");
            qtyControl.className = "cart-qty-control";

            const minusBtn = document.createElement("button");
            minusBtn.type = "button";
            minusBtn.className = "qty-btn";
            minusBtn.textContent = "-";
            minusBtn.addEventListener("click", function () {
                updateCartItemQty(index, item.quantity - 1);
                renderCart();
            });

            const qtyValue = document.createElement("span");
            qtyValue.className = "qty-value";
            qtyValue.textContent = String(item.quantity);

            const plusBtn = document.createElement("button");
            plusBtn.type = "button";
            plusBtn.className = "qty-btn";
            plusBtn.textContent = "+";
            plusBtn.disabled = !inStock;
            plusBtn.addEventListener("click", function () {
                updateCartItemQty(index, item.quantity + 1);
                renderCart();
            });

            qtyControl.appendChild(minusBtn);
            qtyControl.appendChild(qtyValue);
            qtyControl.appendChild(plusBtn);
            tdQty.appendChild(qtyControl);
            tr.appendChild(tdQty);

            // urun ara toplami (fiyat x adet)
            const tdSubtotal = document.createElement("td");
            tdSubtotal.textContent = formatPrice(item.price * item.quantity);
            tr.appendChild(tdSubtotal);

            // urunu sepetten silme butonu
            const tdAction = document.createElement("td");
            const removeBtn = document.createElement("button");
            removeBtn.type = "button";
            removeBtn.className = "btn-link-danger";
            removeBtn.textContent = "Remove";
            removeBtn.addEventListener("click", function () {
                removeCartItem(index);
                renderCart();
            });
            tdAction.appendChild(removeBtn);
            tr.appendChild(tdAction);

            tbody.appendChild(tr);
        });

        table.appendChild(tbody);
        wrapper.appendChild(table);
        cartContainer.appendChild(wrapper);

        // tablonun altindaki sepet ozeti ve odemeye gecis butonlari
        const footerBar = document.createElement("div");
        footerBar.className = "cart-footer";

        const leftActions = document.createElement("div");
        leftActions.className = "detail-actions";

        // alisverise devam et linki
        const continueLink = document.createElement("a");
        continueLink.href = "index.html";
        continueLink.className = "btn btn-secondary";
        continueLink.textContent = "Continue Shopping";
        leftActions.appendChild(continueLink);

        // sepeti tamamen temizleme butonu
        const clearBtn = document.createElement("button");
        clearBtn.type = "button";
        clearBtn.className = "btn btn-secondary";
        clearBtn.textContent = "Clear Cart";
        clearBtn.addEventListener("click", function () {
            clearCart();
            renderCart();
        });
        leftActions.appendChild(clearBtn);

        const rightSummary = document.createElement("div");
        rightSummary.className = "cart-summary-right";

        // toplam urun sayisi ve toplam tutar
        const totals = document.createElement("div");
        totals.className = "cart-totals";
        totals.innerHTML =
            "<span>Total (" + getCartItemCount() + " items):</span> " +
            "<strong>" + formatPrice(getCartTotal()) + "</strong>";
        rightSummary.appendChild(totals);

        // odeme sayfasina (form.html) giden buton
        const checkoutLink = document.createElement("a");
        checkoutLink.href = "form.html";
        checkoutLink.className = "btn btn-primary";
        checkoutLink.textContent = "Proceed to Payment";
        rightSummary.appendChild(checkoutLink);

        footerBar.appendChild(leftActions);
        footerBar.appendChild(rightSummary);
        cartContainer.appendChild(footerBar);
    }

    // sayfa acilinca sepet tablosunu ilk kez cizer
    renderCart();
});
