document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    form.addEventListener("submit", function(e){

        e.preventDefault();

        alert("Profile updated successfully! (Demo)");

    });

});