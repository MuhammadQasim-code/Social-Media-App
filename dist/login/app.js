const email = document.getElementById("email");
const password = document.getElementById("password");

window.login = () => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let signedUpUser = users.find(u => u.email === email.value && u.password === password.value);

    if (signedUpUser) {
        localStorage.setItem("obj", JSON.stringify(signedUpUser));
        window.location.replace("../index.html");
    } else {
        alert("Incorrect Email or Password");
    }
};
