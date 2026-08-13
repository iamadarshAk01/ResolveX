document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("complaintForm");

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            return;
        }

        const complaintData = {
            title: document.getElementById("title").value,
            category: document.getElementById("category").value,
            priority: document.getElementById("priority").value,
            department: document.getElementById("department").value,
            description: document.getElementById("description").value
        };

        try {

            const response = await fetch("http://localhost:5000/api/complaints", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(complaintData)
            });

            const data = await response.json();

            if (data.success) {
                alert("Complaint submitted successfully!");
                form.reset();
            } else {
                alert(data.message);
            }

        } catch (err) {
            console.error(err);
            alert("Server Error");
        }

    });

});