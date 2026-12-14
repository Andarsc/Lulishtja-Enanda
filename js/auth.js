const authRegisterForm = document.getElementById("register-form");
const authLoginForm = document.getElementById("login-form");
const authMessage = document.getElementById("message");

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function findUser(users, email) {
    for (const user of users) {
        if (user.email === email) {
            return user;
        }
    }
    return null;
}

function showMessage(text, type) {
    authMessage.textContent = text;
    authMessage.className = type;
}

if (authRegisterForm) {
    authRegisterForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirm-password").value;
        const users = getUsers();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showMessage("Please enter a valid email.", "gabim");
        } else if (password.length < 8) {
            showMessage("The password needs at least 8 characters.", "gabim");
        } else if (password !== confirmPassword) {
            showMessage("The passwords don't match.", "gabim");
        } else if (findUser(users, email)) {
            showMessage("This email is already registered.", "gabim");
        } else {
            users.push({ name: name, phone: phone, email: email, password: password });
            localStorage.setItem("users", JSON.stringify(users));
            showMessage("Registration successful!", "sukses");
            authRegisterForm.reset();
        }
    });
}

if (authLoginForm) {
    authLoginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;
        const user = findUser(getUsers(), email);

        if (user && user.password === password) {
            localStorage.setItem("loggedIn", email);
            showMessage("You are logged in!", "sukses");
            authLoginForm.reset();
        } else {
            showMessage("Wrong email or password.", "gabim");
        }
    });
}
