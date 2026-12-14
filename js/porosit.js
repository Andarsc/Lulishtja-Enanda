const paymentSelect = document.querySelector("#payment");
const bankInfo = document.querySelector("#bank-info");
const orderForm = document.querySelector("#order-form");
const message = document.querySelector("#message");

if (paymentSelect.value === "online") {
    bankInfo.hidden = false;
} else {
    bankInfo.hidden = true;
}
paymentSelect.addEventListener("change" , function () {
    if(paymentSelect.value === "online") {
        bankInfo.hidden = false;
    } else {
        bankInfo.hidden=true;
    }
    message.textContent="";
});
orderForm.addEventListener("submit",function(event) {
       event.preventDefault();
    if (!orderForm.checkValidity()) {
        orderForm.reportValidity();
        return;
    }

    if (paymentSelect.value === "online") {
        bankInfo.hidden = false;
        message.textContent =
            "Porosia u plotësua. Ju lutemi, ndiqni udhëzimet e pagesës.";
    } else {
        message.textContent =
            "Porosia u plotësua. Pagesën e bëni kur ta merrni porosinë.";
    }
});