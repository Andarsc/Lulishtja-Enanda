const registerForm = document.querySelector("#register-form");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const message = document.querySelector("#message");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if(!registerForm,checkValidity()) {
        registerForm.reportValidity();
        return;
    }
    if(passwordInput.value !== confirmPasswordInput.value) {
        message.textContent = "Fjalekalimet nuk perputhen.";
        confirmPasswordInput.focus();
        return
    }
    message.textContent = "Formulari u plotesua me sukses"
});