const passwordInput = document.querySelector("#password");
const showPasswordButton = document.querySelector("#show-password");
const loginForm = document.querySelector("#login-form");
const message = document.querySelector("#message");
showPasswordButton.addEventListener("click" , function () {
    if (passwordInput.type === "password"){
        passwordInput.type = "text";
        showPasswordButton.textContent = "Fsheh fjalekalimin";
    } else{
        passwordInput.type = "password";
        showPasswordButton.textContent = "Shfaq fjalekalimin";
    }
});

loginForm.addEventListener("submit",function (event) {
    event.preventDefault();

    if(!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
    }
    message.textContent = "Formulari u plotesua"; 
})