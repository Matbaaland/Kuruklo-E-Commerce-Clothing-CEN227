// urun renk isimlerinin hex renk kodlari, kucuk karelerde dogru renk gozuksun diye
const COLOR_MAP = {
    "Black": "#1a1a1a",
    "Navy": "#1b2a4a",
    "Dark Green": "#1f4232",
    "Grey": "#8e8e93",
    "Brown": "#6b4423",
    "Beige": "#d9cbb8",
    "White": "#ffffff",
    "Lilac": "#c8a2c8",
    "Red": "#b8292f",
    "Orange": "#e06d24",
    "Anthracite": "#383b3e",
    "Classic Indigo": "#2f4b7c",
    "Indigo": "#384e7c",
    "Pale Pink": "#e8b4c0",
    "Mustard": "#d49b24",
    "Burgundy": "#6d1a2a",
    "Khaki": "#7a7652"
};

// sepeti tarayicida saklamak icin kullanilan anahtar isimleri
const CART_STORAGE_KEY = "kuruklo_cart";
const WINDOW_CART_PREFIX = "KURUKLO_CART:";
const HASH_CART_PREFIX = "#cart=";

// renk adina gore hex kodu dondurur, bulamazsa gri doner
function getColorHex(colorName) {
    return COLOR_MAP[colorName] || "#cccccc";
}

// sayiyi formatlayip sonuna tl ekler
function formatPrice(amount) {
    return Number(amount).toLocaleString("en-US") + " TL";
}

// url adresindeki ?id=1 gibi parametreleri okumak icin
function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

// verilen id ye gore data.js icindeki products dizisinden urunu bulur
function getProductById(id) {
    const numId = Number(id);
    return products.find(function (item) {
        return item.id === numId;
    }) || null;
}

// secilen urun, renk ve bedenin stokta olup olmadigini true/false dondurur
function isVariantInStock(product, color, size) {
    if (!product || !product.stock || !product.stock[color]) {
        return false;
    }
    return product.stock[color][size] === true;
}

// urun resmi olusturur, eger resim dosyasi bulunamazsa yerine yaziyla yedek kutu basar
function createProductImage(src, altText, productName, colorName) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = altText;

    // resim yuklenirken hata olursa calisan kisim
    img.addEventListener("error", function () {
        const parent = img.parentElement;
        if (!parent) return;
        img.remove();

        // daha onceden eklenmis yedek kutu varsa temizler
        const existingFallback = parent.querySelector(".image-fallback");
        if (existingFallback) {
            existingFallback.remove();
        }

        const fallback = document.createElement("div");
        fallback.className = "image-fallback";

        const title = document.createElement("strong");
        title.textContent = productName + " (" + colorName + ")";

        const pathHint = document.createElement("span");
        pathHint.textContent = src;

        fallback.appendChild(title);
        fallback.appendChild(pathHint);
        parent.appendChild(fallback);
    });

    return img;
}

// dosya olarak acildiginda (#cart=...) url hash icinden gelen sepet verisini alip kaydeder
function syncCartFromUrlHash() {
    if (typeof window.location.hash !== "string" || window.location.hash.indexOf(HASH_CART_PREFIX) !== 0) {
        return;
    }

    try {
        const encoded = window.location.hash.slice(HASH_CART_PREFIX.length);
        const parsed = JSON.parse(decodeURIComponent(encoded));
        if (Array.isArray(parsed)) {
            const serialized = JSON.stringify(parsed);
            window.name = WINDOW_CART_PREFIX + serialized;
            try {
                localStorage.setItem(CART_STORAGE_KEY, serialized);
            } catch (e) {
                // tarayici depolamaya izin vermezse hata patlamasin diye bos biraktik
            }
        }
    } catch (e) {
        // url deki veri bozuksa gormezden gelir
    }

    // url deki uzun #cart=... kismini adres cubugundan temizler
    try {
        history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (e) {
        // adres degistirmeye izin verilmezse bisey yapmaz
    }
}

// sayfa yuklenir yuklenmez url hash varsa sepeti esitler
syncCartFromUrlHash();

// mevcut sepeti okur, once window.name e bakar yoksa localstorage dan ceker
function getCart() {
    if (typeof window.name === "string" && window.name.indexOf(WINDOW_CART_PREFIX) === 0) {
        try {
            const parsedFromWindow = JSON.parse(window.name.slice(WINDOW_CART_PREFIX.length));
            if (Array.isArray(parsedFromWindow)) {
                return parsedFromWindow;
            }
        } catch (e) {
            // bozuksa asagidaki localstorage kismina gecer
        }
    }

    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        return [];
    }
}

// sepeti hem window.name hem localstorage a kaydeder ve ust menudeki sayiyi gunceller
function saveCart(cart) {
    const serialized = JSON.stringify(cart);
    window.name = WINDOW_CART_PREFIX + serialized;

    try {
        localStorage.setItem(CART_STORAGE_KEY, serialized);
    } catch (e) {
        // localstorage kapaliysa hata vermesin diye
    }
    updateCartNavCount();
}

// sepete yeni urun ekler, ayni urun+renk+beden zaten varsa sadece adedini artirir
function addToCart(product, color, size, quantity) {
    if (!isVariantInStock(product, color, size)) {
        return;
    }

    const cart = getCart();
    const qtyToAdd = Math.max(1, Number(quantity) || 1);
    const existing = cart.find(function (item) {
        return item.productId === product.id && item.color === color && item.size === size;
    });

    if (existing) {
        existing.quantity += qtyToAdd;
    } else {
        cart.push({
            productId: product.id,
            sku: product.sku,
            name: product.name,
            price: product.price,
            color: color,
            size: size,
            quantity: qtyToAdd
        });
    }

    saveCart(cart);
}

// sepetteki belirli siradaki urunun adedini degistirir, 0 veya altiysa urunu siler
function updateCartItemQty(index, newQty) {
    const cart = getCart();
    const item = cart[index];
    if (!item) return;

    if (newQty <= 0) {
        cart.splice(index, 1);
    } else {
        item.quantity = newQty;
    }

    saveCart(cart);
}

// sepetteki urunu tamamen cikarir
function removeCartItem(index) {
    const cart = getCart();
    if (index >= 0 && index < cart.length) {
        cart.splice(index, 1);
        saveCart(cart);
    }
}

// sepeti komple bosaltir
function clearCart() {
    saveCart([]);
}

// sepetteki toplam urun adedini hesaplar
function getCartItemCount() {
    return getCart().reduce(function (sum, item) {
        return sum + item.quantity;
    }, 0);
}

// sepetteki urunlerin toplam fiyatini hesaplar
function getCartTotal() {
    return getCart().reduce(function (sum, item) {
        return sum + item.price * item.quantity;
    }, 0);
}

// sag ustteki cart yazisinin yanina sepetteki urun sayisini yazar, ornek: cart (2)
function updateCartNavCount() {
    const cartNavLink = document.getElementById("cartNavLink");
    if (!cartNavLink) return;
    const count = getCartItemCount();
    cartNavLink.textContent = count > 0 ? "Cart (" + count + ")" : "Cart";
}

// html tamamen yuklenince calisir
document.addEventListener("DOMContentLoaded", function () {
    updateCartNavCount();

    // eger site sunucusuz direkt file:// olarak acildiysa sayfalar arasi geciste sepet kaybolmasin diye linklerin sonuna sepeti ekler
    if (window.location.protocol === "file:") {
        document.addEventListener("click", function (event) {
            const link = event.target.closest("a[href]");
            if (!link) return;
            const href = link.getAttribute("href");
            if (!href || href.indexOf("#") === 0 || href.indexOf("http") === 0 || href.indexOf("mailto:") === 0) {
                return;
            }
            const baseHref = href.split("#")[0];
            const cart = getCart();
            link.setAttribute("href", baseHref + HASH_CART_PREFIX + encodeURIComponent(JSON.stringify(cart)));
        });
    }
});
