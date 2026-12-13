const paymentSelect = document.querySelector("#payment");
const bankInfo = document.querySelector("#bank-info");
const orderForm = document.querySelector("#order-form");
const message = document.querySelector("#message");


paymentSelect.addEventListener("change" , function () {
    bankInfo.hidden = paymentSelect.value !== "online";
});

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if(!orderForm.checkValidity()){
        orderForm.reportValidity();
        return;
    }
    if(paymentSelect.value === "online") {
        bankInfo.hidden = false;
        message.textContent = "Porosia u plotesuar";
    } else {
        message.textContent = "Porosia u plotesua.Pagesen e beni kur ta merrni porosine";
    }
});