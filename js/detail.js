// urun detay sayfasi yuklenince urunu bulup ekrana basar
document.addEventListener("DOMContentLoaded", function () {
    const detailContainer = document.getElementById("detailContainer");
    const breadcrumbName = document.getElementById("breadcrumbName");

    // url den ?id=... parametresini alir, id yoksa ilk urunu gosterir
    const idParam = getQueryParam("id");
    const product = idParam ? getProductById(idParam) : products[0];

    // gecersiz id verildiyse urun bulunamadi mesaji gosterip cikar
    if (!product) {
        breadcrumbName.textContent = "Not Found";
        detailContainer.innerHTML =
            '<div class="empty-state">' +
            "<p>The requested product could not be found.</p><br>" +
            '<a href="index.html" class="btn btn-primary">Back to Products</a>' +
            "</div>";
        return;
    }

    // url de renk secili geldiyse onu alir, yoksa urunun ilk rengini ve ilk bedenini secer
    const colorParam = getQueryParam("color");
    let selectedColor = product.colors.includes(colorParam) ? colorParam : product.colors[0];
    let selectedSize = product.sizes[0];
    let selectedQty = 1;
    let addedMessage = "";

    // ustteki yol gostericideki urun adini ve tarayici sekme basligini gunceller
    breadcrumbName.textContent = product.name;
    document.title = product.name + " - KURUKLO";

    // urun detay ekranini bastan cizer (renk veya beden degisince tekrar cagrilir)
    function renderDetail() {
        const inStock = isVariantInStock(product, selectedColor, selectedSize);
        if (selectedQty < 1) {
            selectedQty = 1;
        }

        detailContainer.innerHTML = "";

        const layout = document.createElement("div");
        layout.className = "detail-layout";

        // sol taraf: secili rengin urun fotografi
        const imageBox = document.createElement("div");
        imageBox.className = "detail-image-box";
        imageBox.appendChild(
            createProductImage(
                product.images[selectedColor],
                product.name + " - " + selectedColor,
                product.name,
                selectedColor
            )
        );
        layout.appendChild(imageBox);

        // sag taraf: urun bilgileri, secenekler ve sepete ekleme kismi
        const info = document.createElement("div");

        // kategori ve stok kodu
        const skuEl = document.createElement("div");
        skuEl.className = "detail-sku";
        skuEl.textContent = product.category + " · SKU: " + product.sku;
        info.appendChild(skuEl);

        // urun adi
        const titleEl = document.createElement("h1");
        titleEl.className = "detail-title";
        titleEl.textContent = product.name;
        info.appendChild(titleEl);

        // urun fiyati
        const priceEl = document.createElement("div");
        priceEl.className = "detail-price";
        priceEl.textContent = formatPrice(product.price);
        info.appendChild(priceEl);

        // urun aciklamasi varsa ekler
        if (product.description) {
            const descEl = document.createElement("p");
            descEl.className = "detail-description";
            descEl.textContent = product.description;
            info.appendChild(descEl);
        }

        // kalip, materyal ve secili renk/beden stok durumu tablosu
        const specs = document.createElement("div");
        specs.className = "detail-specs";
        specs.innerHTML =
            '<div class="spec-row"><span class="spec-label">Fit</span><span>' + product.fit + "</span></div>" +
            '<div class="spec-row"><span class="spec-label">Material</span><span>' + product.material + "</span></div>" +
            '<div class="spec-row"><span class="spec-label">Stock (' + selectedColor + " / " + selectedSize + ")</span><span>" + (inStock ? "In Stock" : "Out of Stock") + "</span></div>";
        info.appendChild(specs);

        // renk secim butonlari
        const colorSection = document.createElement("div");
        colorSection.className = "option-section";

        const colorLabel = document.createElement("span");
        colorLabel.className = "option-label";
        colorLabel.textContent = "Color: " + selectedColor;
        colorSection.appendChild(colorLabel);

        const colorList = document.createElement("div");
        colorList.className = "option-list";

        product.colors.forEach(function (color) {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "option-btn" + (color === selectedColor ? " selected" : "");

            const swatch = document.createElement("span");
            swatch.className = "color-square";
            swatch.style.backgroundColor = getColorHex(color);

            const text = document.createElement("span");
            text.textContent = color;

            btn.appendChild(swatch);
            btn.appendChild(text);

            // renge tiklaninca secili rengi degistirip ekrani gunceller
            btn.addEventListener("click", function () {
                selectedColor = color;
                addedMessage = "";
                renderDetail();
            });

            colorList.appendChild(btn);
        });

        colorSection.appendChild(colorList);
        info.appendChild(colorSection);

        // beden secim butonlari
        const sizeSection = document.createElement("div");
        sizeSection.className = "option-section";

        const sizeLabel = document.createElement("span");
        sizeLabel.className = "option-label";
        sizeLabel.textContent = "Size: " + selectedSize;
        sizeSection.appendChild(sizeLabel);

        const sizeList = document.createElement("div");
        sizeList.className = "option-list";

        product.sizes.forEach(function (size) {
            const variantInStock = isVariantInStock(product, selectedColor, size);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className =
                "option-btn" +
                (size === selectedSize ? " selected" : "") +
                (!variantInStock ? " out-of-stock" : "");
            btn.textContent = size;

            // bedene tiklaninca secili bedeni degistirip ekrani gunceller
            btn.addEventListener("click", function () {
                selectedSize = size;
                addedMessage = "";
                renderDetail();
            });

            sizeList.appendChild(btn);
        });

        sizeSection.appendChild(sizeList);
        info.appendChild(sizeSection);

        // adet secme kutusu
        const qtySection = document.createElement("div");
        qtySection.className = "option-section";

        const qtyLabel = document.createElement("label");
        qtyLabel.className = "option-label";
        qtyLabel.setAttribute("for", "detailQuantity");
        qtyLabel.textContent = "Quantity";
        qtySection.appendChild(qtyLabel);

        const qtyInput = document.createElement("input");
        qtyInput.type = "number";
        qtyInput.id = "detailQuantity";
        qtyInput.className = "form-control qty-input";
        qtyInput.min = "1";
        qtyInput.value = String(selectedQty);
        // stokta yoksa adet kutusu kilitlenir
        qtyInput.disabled = !inStock;
        qtyInput.addEventListener("input", function () {
            const val = parseInt(qtyInput.value, 10);
            if (!isNaN(val)) {
                selectedQty = val;
            }
        });
        qtySection.appendChild(qtyInput);
        info.appendChild(qtySection);

        // sepete ekle ve sepete git butonlari
        const actions = document.createElement("div");
        actions.className = "detail-actions";

        if (inStock) {
            const addBtn = document.createElement("button");
            addBtn.type = "button";
            addBtn.className = "btn btn-primary";
            addBtn.textContent = "Add to Cart";
            // sepete ekle butonuna basinca sepete atar ve altta yesil bildirim gosterir
            addBtn.addEventListener("click", function () {
                const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
                selectedQty = qty;
                addToCart(product, selectedColor, selectedSize, qty);
                addedMessage = qty + "x " + product.name + " (" + selectedColor + " / " + selectedSize + ") added to cart.";
                renderDetail();
            });
            actions.appendChild(addBtn);
        } else {
            // stokta degilse buton pasif ve out of stock yazar
            const disabledBtn = document.createElement("button");
            disabledBtn.type = "button";
            disabledBtn.className = "btn btn-primary";
            disabledBtn.disabled = true;
            disabledBtn.textContent = "Out of Stock";
            actions.appendChild(disabledBtn);
        }

        const cartLink = document.createElement("a");
        cartLink.href = "table.html";
        cartLink.className = "btn btn-secondary";
        cartLink.textContent = "Go to Cart";
        actions.appendChild(cartLink);

        info.appendChild(actions);

        // sepete urun eklendiyse yesil bilgi kutusu basilir
        if (addedMessage) {
            const notice = document.createElement("div");
            notice.className = "cart-notice";
            notice.innerHTML =
                "<span>" + addedMessage + '</span> <a href="table.html" class="table-link">View Cart</a>';
            info.appendChild(notice);
        }

        layout.appendChild(info);
        detailContainer.appendChild(layout);
    }

    // sayfa acilirken detaylari ilk kez cizer
    renderDetail();
});
