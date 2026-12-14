const passwordInput = document.querySelector("#password");
const confirmPasswordInput = document.querySelector("#confirm-password");
const showPasswordButton = document.querySelector("#show-password");
const showConfirmPasswordButton = document.querySelector("#show-confirm-password");

showPasswordButton.addEventListener("click" , function () {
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
