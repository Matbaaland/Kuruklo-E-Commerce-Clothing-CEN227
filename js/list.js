// ana sayfa yuklenince urun listeleme, filtreleme ve arama islemleri baslar
document.addEventListener("DOMContentLoaded", function () {
    // html deki urun gridi, kategori butonlari ve arama kutusunu yakaliyo
    const productGrid = document.getElementById("productGrid");
    const categoryFilters = document.getElementById("categoryFilters");
    const searchInput = document.getElementById("searchInput");

    // secili kategori, arama yazisi ve her urun kartinda o an secili rengin sirasini tutar
    let selectedCategory = "All";
    let searchQuery = "";
    const activeColorIndex = {};

    // urunleri filtreleyip ekrana kart olarak basan ana fonksiyon
    function renderProducts() {
        // secili kategori ve arama metnine uyan urunleri suzer
        const filtered = products.filter(function (product) {
            const matchesCategory =
                selectedCategory === "All" || product.category === selectedCategory;

            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
                q === "" ||
                product.name.toLowerCase().includes(q) ||
                product.sku.toLowerCase().includes(q) ||
                product.category.toLowerCase().includes(q) ||
                product.fit.toLowerCase().includes(q);

            return matchesCategory && matchesSearch;
        });

        // once eski kartlari temizler
        productGrid.innerHTML = "";

        // eslesen urun yoksa bos durum mesaji gosterir
        if (filtered.length === 0) {
            const empty = document.createElement("div");
            empty.className = "empty-state";
            empty.textContent = "No products matched your filter.";
            productGrid.appendChild(empty);
            return;
        }

        // filtrelenen her urun icin tek tek kart olusturur
        filtered.forEach(function (product) {
            const colorIdx = activeColorIndex[product.id] || 0;
            const currentColor = product.colors[colorIdx] || product.colors[0];
            const detailUrl = "detail.html?id=" + product.id + "&color=" + encodeURIComponent(currentColor);

            const card = document.createElement("article");
            card.className = "product-card";

            // urun resmi ve detay sayfasina giden link kismi
            const imageLink = document.createElement("a");
            imageLink.href = detailUrl;
            imageLink.className = "card-image-box";
            const imgEl = createProductImage(
                product.images[currentColor],
                product.name + " - " + currentColor,
                product.name,
                currentColor
            );
            imageLink.appendChild(imgEl);
            card.appendChild(imageLink);

            // resmin altindaki yazi, renk ve fiyat kismi
            const body = document.createElement("div");
            body.className = "card-body";

            // kategori ve kalip bilgisi
            const meta = document.createElement("div");
            meta.className = "card-meta";
            meta.textContent = product.category + " · " + product.fit;
            body.appendChild(meta);

            const titleRow = document.createElement("div");
            titleRow.className = "card-title-row";

            // urun baslik linki
            const titleLink = document.createElement("a");
            titleLink.href = detailUrl;
            titleLink.className = "card-title";
            titleLink.textContent = product.name;
            titleRow.appendChild(titleLink);

            // sagdaki kucuk renk kutucugu ve +sayi gostergesi, tiklayinca diger renge gecer
            const colorBadge = document.createElement("button");
            colorBadge.type = "button";
            colorBadge.className = "card-color-badge";
            colorBadge.title = "Available colors: " + product.colors.join(", ") + " (click to preview)";

            const swatch = document.createElement("span");
            swatch.className = "color-square";
            swatch.style.backgroundColor = getColorHex(currentColor);
            colorBadge.appendChild(swatch);

            // birden fazla renk varsa +1, +2 seklinde kac ekstra renk oldugunu yazar
            if (product.colors.length > 1) {
                const extraCount = document.createElement("span");
                extraCount.textContent = "+" + (product.colors.length - 1);
                colorBadge.appendChild(extraCount);
            }

            // renk butonuna tiklaninca siradaki renge gecirip kartlari tekrar cizer
            colorBadge.addEventListener("click", function () {
                activeColorIndex[product.id] = ((activeColorIndex[product.id] || 0) + 1) % product.colors.length;
                renderProducts();
            });

            titleRow.appendChild(colorBadge);
            body.appendChild(titleRow);

            // urun fiyati
            const price = document.createElement("div");
            price.className = "card-price";
            price.textContent = formatPrice(product.price);
            body.appendChild(price);

            card.appendChild(body);
            productGrid.appendChild(card);
        });
    }

    // kategori butonlarindan birine tiklaninca aktif sinifi degistirir ve listeyi yeniler
    categoryFilters.addEventListener("click", function (event) {
        const btn = event.target.closest(".filter-btn");
        if (!btn) return;

        const buttons = categoryFilters.querySelectorAll(".filter-btn");
        buttons.forEach(function (b) {
            b.classList.remove("active");
        });
        btn.classList.add("active");

        selectedCategory = btn.getAttribute("data-category");
        renderProducts();
    });

    // arama kutusuna bir sey yazildikca anlik olarak listeyi filtreler
    searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value;
        renderProducts();
    });

    // sayfa ilk acildiginda tum urunleri ekrana basar
    renderProducts();
});
