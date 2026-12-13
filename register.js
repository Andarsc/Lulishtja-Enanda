const registerForm = document.querySelector("#register-form");
const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const showPasswordButton = document.querySelector("#show-password");
const showConfirmPasswordButton = document.querySelector("#show-confirm-password");
const message = document.querySelector("#message");

showConfirmPasswordButton.addEventListener("click" , function () {
    if(passwordInput.type === "password") {
        passwordInput.type = "text";
        showPasswordButton.textContent = "Fsheh";
    }else{
        passwordInput.type = "password";
        showPasswordButton.textContent = "Shfaq";
    }
});
showConfirmPasswordButton.addEventListener("click" , function () {
    if(confirmPasswordInput.type === "password"){
        confirmPasswordInput.type = "text";
        showConfirmPasswordButton.textContent = "Fsheh";
    } else {
        confirmPasswordInput.type = "password";
        showConfirmPasswordButton.textContent = "Shfaq";
    } 
});

confirmPasswordInput.addEventListener("input" , function () {
    confirmPasswordInput.setCustomValidity("");
});

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    message.textContent = "";
    return;


    if(!registerForm,checkValidity()) {
        registerForm.reportValidity();
        return;
    }
    if(passwordInput.value !== confirmPasswordInput.value) {
        message.textContent = "Fjalekalimet nuk perputhen.Shkruani perseri fjalekalimin.";
        confirmPasswordInput.focus();
        return
    }
    message.textContent = "Formulari u plotesua me sukses"
});