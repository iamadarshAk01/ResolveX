document.addEventListener("DOMContentLoaded", () => {

    console.log("ResolveX Dashboard Loaded");

    // Animate statistics cards
    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(() => {
            card.style.transition = "all 0.5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 150);
    });

    // Highlight current sidebar item
    document.querySelectorAll(".menu li").forEach(item => {
        item.addEventListener("click", function () {
            document.querySelectorAll(".menu li").forEach(li => li.classList.remove("active"));
            this.classList.add("active");
        });
    });

    // Greeting based on time
    const title = document.querySelector(".topbar h1");

    if (title) {
        const hour = new Date().getHours();
        let greeting = "Welcome Back";

        if (hour < 12) {
            greeting = "Good Morning";
        } else if (hour < 17) {
            greeting = "Good Afternoon";
        } else {
            greeting = "Good Evening";
        }

        title.innerHTML = `${greeting} 👋`;
    }

    console.log("Dashboard Ready");
});