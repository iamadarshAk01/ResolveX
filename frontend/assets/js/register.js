const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const full_name = document.getElementById("full_name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (!full_name || !email || !password) {
        alert("Please fill all fields.");
        return;
    }

    // Temporary Demo Mode
    // Backend will be connected later

    const user = {
        full_name,
        email
    };

    localStorage.setItem("resolvex_user", JSON.stringify(user));

    alert("Registration Successful!");

    window.location.href = "login.html";

});