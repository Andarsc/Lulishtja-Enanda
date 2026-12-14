const passwordInput = document.querySelector("#password");
const showPasswordButton = document.querySelector("#show-password");
showPasswordButton.addEventListener("click" , function () {
    if (passwordInput.type === "password"){
        passwordInput.type = "text";
        showPasswordButton.textContent = "Fsheh fjalekalimin";
    } else{
        passwordInput.type = "password";
        showPasswordButton.textContent = "Shfaq fjalekalimin";
    }
});
