const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const email = document.getElementById("emailId");
const password = document.getElementById("password");

window.signup = () => {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let obj = {
        firstName: firstName.value,
        lastName: lastName.value,
        email: email.value,
        password: password.value
    };

    users.push(obj);

    localStorage.setItem("users", JSON.stringify(users));

    localStorage.setItem("obj", JSON.stringify(obj));
    window.location.replace("../index.html");
};
