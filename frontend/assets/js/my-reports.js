document.addEventListener("DOMContentLoaded", async () => {

    const reportsContainer = document.getElementById("reportsContainer");
    const searchInput = document.querySelector(".search-section input");
    const statusFilter = document.querySelector(".search-section select");

    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    let complaints = [];

    async function loadComplaints() {

        try {

            const response = await fetch("http://localhost:5000/api/complaints", {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            const data = await response.json();

            if (!data.success) {
                reportsContainer.innerHTML = "<p>Unable to load complaints.</p>";
                return;
            }

            complaints = data.complaints;
            displayComplaints(complaints);

        } catch (error) {

            console.error(error);

            reportsContainer.innerHTML =
                "<p>Server connection failed.</p>";

        }

    }

    function displayComplaints(list) {

        reportsContainer.innerHTML = "";

        if (list.length === 0) {

            reportsContainer.innerHTML =
                "<h3>No complaints found.</h3>";

            return;
        }

        list.forEach(c => {

            let statusClass = "pending";

            if (c.status.toLowerCase() === "resolved")
                statusClass = "resolved";

            else if (
                c.status.toLowerCase() === "under review" ||
                c.status.toLowerCase() === "in progress"
            )
                statusClass = "progress";

            reportsContainer.innerHTML += `
            
            <div class="report-card">

                <div>

                    <h2>${c.title}</h2>

                    <p><strong>ID:</strong> RX${c.id}</p>

                    <p>${c.department}</p>

                    <span class="status ${statusClass}">
                        ${c.status}
                    </span>

                </div>

                <a href="report-details.html?id=${c.id}" class="view-btn">
                    View Details
                </a>

            </div>
            
            `;

        });

    }

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        const filtered = complaints.filter(c =>
            c.title.toLowerCase().includes(value)
        );

        displayComplaints(filtered);

    });

    statusFilter.addEventListener("change", () => {

        const value = statusFilter.value;

        if (value === "All Status") {
            displayComplaints(complaints);
            return;
        }

        const filtered = complaints.filter(c =>
            c.status.toLowerCase() === value.toLowerCase()
        );

        displayComplaints(filtered);

    });

    loadComplaints();

});