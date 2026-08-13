document.addEventListener("DOMContentLoaded", () => {
    loadDashboard();
});

let complaintChart = null;
let categoryChart = null;

async function loadDashboard() {
    try {

        // Dashboard Stats
        const dashboardResponse = await fetch("http://localhost:5000/api/admin/dashboard");
        const dashboardData = await dashboardResponse.json();

        if (dashboardData.success) {

            const stats = dashboardData.stats;

            document.getElementById("totalComplaints").innerText = stats.totalComplaints || 0;
            document.getElementById("pendingComplaints").innerText = stats.pending || 0;
            document.getElementById("resolvedComplaints").innerText = stats.resolved || 0;

            // Support both inProgress and underReview
            stats.inProgress = stats.inProgress ?? stats.underReview ?? 0;

            updateProgressBars(stats);
            createLineChart(stats);
            createStatusChart(stats);
        }

        // Recent Complaints
        const complaintsResponse = await fetch("http://localhost:5000/api/admin/complaints");
        const complaintsData = await complaintsResponse.json();

        if (complaintsData.success) {
            loadRecentComplaints(complaintsData.complaints);
        }

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

function updateProgressBars(stats) {

    const total = Number(stats.totalComplaints);

    if (total === 0) return;

    const resolved = Math.round((stats.resolved / total) * 100);
    const pending = Math.round((stats.pending / total) * 100);
    const progress = Math.round((stats.inProgress / total) * 100);

    const resolvedBar = document.getElementById("resolvedBar");
    const reviewBar = document.getElementById("reviewBar");
    const pendingBar = document.getElementById("pendingBar");

    if (resolvedBar) {
        resolvedBar.style.width = resolved + "%";
        resolvedBar.innerText = resolved + "%";
    }

    if (reviewBar) {
        reviewBar.style.width = progress + "%";
        reviewBar.innerText = progress + "%";
    }

    if (pendingBar) {
        pendingBar.style.width = pending + "%";
        pendingBar.innerText = pending + "%";
    }
}

function loadRecentComplaints(complaints) {

    const tbody = document.getElementById("recentComplaints");

    if (!tbody) return;

    tbody.innerHTML = "";

    complaints.slice(0, 5).forEach(c => {

        tbody.innerHTML += `
        <tr>
            <td>#${c.id}</td>
            <td>${c.full_name || "Student"}</td>
            <td>${c.department || "-"}</td>
            <td>
                <span class="badge ${
                    c.status === "Resolved"
                        ? "bg-success"
                        : c.status === "Pending"
                        ? "bg-warning text-dark"
                        : "bg-primary"
                }">
                    ${c.status}
                </span>
            </td>
            <td>${c.priority || "-"}</td>
        </tr>`;
    });
}

function createLineChart(stats) {

    const ctx = document.getElementById("complaintChart");

    if (!ctx) return;

    if (complaintChart) complaintChart.destroy();

    complaintChart = new Chart(ctx, {

        type: "bar",

        data: {

            labels: [
                "Pending",
                "In Progress",
                "Resolved"
            ],

            datasets: [{

                label: "Complaints",

                data: [
                    stats.pending,
                    stats.inProgress,
                    stats.resolved
                ],

                backgroundColor: [
                    "#f59e0b",
                    "#2563eb",
                    "#10b981"
                ],

                borderRadius: 10
            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {
                legend: {
                    display: false
                }
            }
        }

    });
}

function createStatusChart(stats) {

    const ctx = document.getElementById("categoryChart");

    if (!ctx) return;

    if (categoryChart) categoryChart.destroy();

    categoryChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: [
                "Pending",
                "In Progress",
                "Resolved"
            ],

            datasets: [{

                data: [
                    stats.pending,
                    stats.inProgress,
                    stats.resolved
                ],

                backgroundColor: [
                    "#f59e0b",
                    "#2563eb",
                    "#10b981"
                ],

                borderWidth: 0

            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    position: "bottom"
                }

            }

        }

    });
}