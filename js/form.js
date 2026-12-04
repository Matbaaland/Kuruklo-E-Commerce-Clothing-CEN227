// siparis ve odeme sayfasi yuklenince form ve ozet islemleri baslar
document.addEventListener("DOMContentLoaded", function () {
    // sayfadaki ana kutular ve form alanlari
    const emptyCartNotice = document.getElementById("emptyCartNotice");
    const checkoutLayout = document.getElementById("checkoutLayout");
    const confirmationBox = document.getElementById("confirmationBox");
    const confirmationDetails = document.getElementById("confirmationDetails");

    const orderForm = document.getElementById("orderForm");
    const fullNameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("emailInput");
    const phoneInput = document.getElementById("phoneInput");
    const cityInput = document.getElementById("cityInput");
    const addressInput = document.getElementById("addressInput");
    document.getElementById("notesInput");
    const cardFields = document.getElementById("cardFields");
    const cardNameInput = document.getElementById("cardNameInput");
    const cardNumberInput = document.getElementById("cardNumberInput");
    const cardExpiryInput = document.getElementById("cardExpiryInput");
    const cardCvvInput = document.getElementById("cardCvvInput");

    const summaryItems = document.getElementById("summaryItems");
    const summaryItemCount = document.getElementById("summaryItemCount");
    const summaryTotal = document.getElementById("summaryTotal");

    // sag taraftaki siparis ozetini doldurur, sepet bossa formu gizleyip uyari acar
    function renderCheckoutSummary() {
        const cart = getCart();

        if (cart.length === 0) {
            emptyCartNotice.classList.remove("hidden");
            checkoutLayout.classList.add("hidden");
            return;
        }

        emptyCartNotice.classList.add("hidden");
        checkoutLayout.classList.remove("hidden");

        summaryItems.innerHTML = "";
        cart.forEach(function (item) {
            const row = document.createElement("div");
            row.className = "summary-item";

            const left = document.createElement("div");
            left.className = "summary-item-info";
            left.innerHTML =
                "<strong>" + item.name + "</strong>" +
                "<span>" + item.color + " / " + item.size + " x " + item.quantity + "</span>";

            const right = document.createElement("span");
            right.textContent = formatPrice(item.price * item.quantity);

            row.appendChild(left);
            row.appendChild(right);
            summaryItems.appendChild(row);
        });

        summaryItemCount.textContent = String(getCartItemCount());
        summaryTotal.textContent = formatPrice(getCartTotal());
    }

    // secili odeme yontemi radio butonunun degerini alir
    function getSelectedPaymentMethod() {
        const checked = orderForm.querySelector('input[name="paymentMethod"]:checked');
        return checked ? checked.value : "";
    }

    // kredi karti seciliyse kart alanlarini gosterir, kapida odeme seciliyse gizler ve hatalari temizler
    function toggleCardFields() {
        const method = getSelectedPaymentMethod();
        if (method === "Credit Card") {
            cardFields.classList.remove("hidden");
        } else {
            cardFields.classList.add("hidden");
            setFieldError(cardNameInput, "cardNameError", "");
            setFieldError(cardNumberInput, "cardNumberError", "");
            setFieldError(cardExpiryInput, "cardExpiryError", "");
            setFieldError(cardCvvInput, "cardCvvError", "");
        }
    }

    // input alanina hata mesaji basar veya hatayi temizler
    function setFieldError(inputEl, errorId, message) {
        const errorEl = document.getElementById(errorId);
        if (message) {
            if (inputEl) inputEl.classList.add("invalid");
            errorEl.textContent = message;
            return false;
        } else {
            if (inputEl) inputEl.classList.remove("invalid");
            errorEl.textContent = "";
            return true;
        }
    }

    // formdaki tum alanlari tek tek kontrol eder, hepsi gecerliyse true doner
    function validateForm() {
        let isValid = true;

        // ad soyad en az 3 karakter olmali
        const fullName = fullNameInput.value.trim();
        if (fullName.length < 3) {
            isValid = setFieldError(fullNameInput, "fullNameError", "Please enter your full name (at least 3 characters).") && isValid;
        } else {
            setFieldError(fullNameInput, "fullNameError", "");
        }

        // gecerli e-posta formati kontrolu
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            isValid = setFieldError(emailInput, "emailError", "Please enter a valid email address.") && isValid;
        } else {
            setFieldError(emailInput, "emailError", "");
        }

        // telefon sadece 7 ile 15 arasi rakam olmali
        const phone = phoneInput.value.trim();
        if (!/^\d{7,15}$/.test(phone)) {
            isValid = setFieldError(phoneInput, "phoneError", "Please enter a valid phone number (7-15 digits only).") && isValid;
        } else {
            setFieldError(phoneInput, "phoneError", "");
        }

        // sehir en az 2 harf olmali
        const city = cityInput.value.trim();
        if (city.length < 2) {
            isValid = setFieldError(cityInput, "cityError", "Please enter your city.") && isValid;
        } else {
            setFieldError(cityInput, "cityError", "");
        }

        // adres en az 10 karakter olmali
        const address = addressInput.value.trim();
        if (address.length < 10) {
            isValid = setFieldError(addressInput, "addressError", "Please enter a complete shipping address (at least 10 characters).") && isValid;
        } else {
            setFieldError(addressInput, "addressError", "");
        }

        // odeme yontemi secilmis mi kontrolu
        const paymentMethod = getSelectedPaymentMethod();
        if (!paymentMethod) {
            isValid = setFieldError(null, "paymentError", "Please choose a payment method.") && isValid;
        } else {
            setFieldError(null, "paymentError", "");
        }

        // eger kredi karti secildiyse kart bilgilerini de dogrular
        if (paymentMethod === "Credit Card") {
            const cardName = cardNameInput.value.trim();
            if (cardName.length < 3) {
                isValid = setFieldError(cardNameInput, "cardNameError", "Please enter the cardholder name.") && isValid;
            } else {
                setFieldError(cardNameInput, "cardNameError", "");
            }

            // bosluklari cikarip 16 hane mi diye bakar
            const cardDigits = cardNumberInput.value.replace(/\D/g, "");
            if (cardDigits.length !== 16) {
                isValid = setFieldError(cardNumberInput, "cardNumberError", "Card number must be 16 digits.") && isValid;
            } else {
                setFieldError(cardNumberInput, "cardNumberError", "");
            }

            // son kullanma tarihi 01-12 ay ve 2 haneli yil (mm/yy) formatinda mi kontrol eder
            const expiry = cardExpiryInput.value.trim();
            const expiryMatch = /^(0[1-9]|1[0-2])\/\d{2}$/.exec(expiry);
            if (!expiryMatch) {
                isValid = setFieldError(cardExpiryInput, "cardExpiryError", "Enter expiry date in MM/YY format.") && isValid;
            } else {
                setFieldError(cardExpiryInput, "cardExpiryError", "");
            }

            // cvv 3 haneli rakam olmali
            const cvv = cardCvvInput.value.trim();
            if (!/^\d{3}$/.test(cvv)) {
                isValid = setFieldError(cardCvvInput, "cardCvvError", "CVV must be 3 digits.") && isValid;
            } else {
                setFieldError(cardCvvInput, "cardCvvError", "");
            }
        }

        return isValid;
    }

    // odeme secenegi degistikce kart alanlarini acar veya kapatir
    const paymentRadios = orderForm.querySelectorAll('input[name="paymentMethod"]');
    paymentRadios.forEach(function (radio) {
        radio.addEventListener("change", toggleCardFields);
    });

    // telefona sadece rakam girilmesine izin verir, en fazla 15 hane
    phoneInput.addEventListener("input", function () {
        phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 15);
    });

    // kart numarasini yazarken otomatik 4 erli gruplara ayirip bosluk koyar
    cardNumberInput.addEventListener("input", function () {
        const digits = cardNumberInput.value.replace(/\D/g, "").slice(0, 16);
        const groups = digits.match(/.{1,4}/g);
        cardNumberInput.value = groups ? groups.join(" ") : "";
    });

    // son kullanma tarihine 2 rakam yazinca otomatik araya / koyar (mm/yy)
    cardExpiryInput.addEventListener("input", function () {
        const digits = cardExpiryInput.value.replace(/\D/g, "").slice(0, 4);
        if (digits.length >= 3) {
            cardExpiryInput.value = digits.slice(0, 2) + "/" + digits.slice(2);
        } else {
            cardExpiryInput.value = digits;
        }
    });

    // cvv alanina sadece rakam ve en fazla 3 hane girilmesini saglar
    cardCvvInput.addEventListener("input", function () {
        cardCvvInput.value = cardCvvInput.value.replace(/\D/g, "").slice(0, 3);
    });

    // siparisi onayla butonuna basinca calisir
    orderForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const cart = getCart();
        if (cart.length === 0) {
            renderCheckoutSummary();
            return;
        }

        // formda hata varsa gondermez
        if (!validateForm()) {
            return;
        }

        // rastgele 4 haneli siparis numarasi uretir
        const orderId = "ORD-" + Math.floor(1000 + Math.random() * 9000);
        const paymentMethod = getSelectedPaymentMethod();
        const totalAmount = getCartTotal();
        let paymentSummary = paymentMethod;

        // kredi kartiysa onay ekraninda sadece kartin son 4 hanesini gosterir
        if (paymentMethod === "Credit Card") {
            const digits = cardNumberInput.value.replace(/\D/g, "");
            paymentSummary = "Credit Card (ending in " + digits.slice(-4) + ")";
        }

        // onay kutusunun icini musteri ve siparis bilgileriyle doldurur
        confirmationDetails.innerHTML = "";

        const intro = document.createElement("p");
        intro.textContent =
            "Thank you, " +
            fullNameInput.value.trim() +
            ". Your order " +
            orderId +
            " has been confirmed.";
        confirmationDetails.appendChild(intro);

        const meta = document.createElement("p");
        meta.textContent =
            "Shipping to: " +
            addressInput.value.trim() +
            ", " +
            cityInput.value.trim() +
            " | Payment: " +
            paymentSummary;
        confirmationDetails.appendChild(meta);

        // siparisteki urunleri liste halinde ekler
        const itemsList = document.createElement("ul");
        itemsList.className = "confirmation-items";
        cart.forEach(function (item) {
            const li = document.createElement("li");
            li.textContent =
                item.quantity +
                "x " +
                item.name +
                " (" +
                item.color +
                " / " +
                item.size +
                ") - " +
                formatPrice(item.price * item.quantity);
            itemsList.appendChild(li);
        });
        confirmationDetails.appendChild(itemsList);

        const totalLine = document.createElement("p");
        totalLine.innerHTML = "<strong>Total Paid: " + formatPrice(totalAmount) + "</strong>";
        confirmationDetails.appendChild(totalLine);

        // sepeti temizler, formu gizleyip siparis onay ekranini acar
        clearCart();
        checkoutLayout.classList.add("hidden");
        confirmationBox.classList.remove("hidden");
        window.scrollTo(0, 0);
    });

    // sayfa acilirken kart alanlarini ve siparis ozetini hazirlar
    toggleCardFields();
    renderCheckoutSummary();
});
