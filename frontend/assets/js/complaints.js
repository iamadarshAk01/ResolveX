// =========================================
// ResolveX Complaint Management
// =========================================

const API_URL = "http://localhost:5000/api/admin/complaints";

let complaints = [];
let filteredComplaints = [];

// Load complaints when page opens
document.addEventListener("DOMContentLoaded", () => {
    refreshComplaints();
    document
        .getElementById("searchInput")
        .addEventListener("keyup", filterComplaints);

    document
        .getElementById("departmentFilter")
        .addEventListener("change", filterComplaints);

    document
        .getElementById("statusFilter")
        .addEventListener("change", filterComplaints);

    document
        .getElementById("priorityFilter")
        .addEventListener("change", filterComplaints);
});

// =========================================
// LOAD COMPLAINTS
// =========================================

async function loadComplaints() {

    try {

        const response = await fetch(API_URL);

        const data = await response.json();

        if (!data.success) {

            alert("Failed to load complaints.");

            return;
        }

        complaints = data.complaints;

        filteredComplaints = [...complaints];

        renderTable(filteredComplaints);

    }

    catch (err) {

        console.error(err);

        alert("Cannot connect to server.");

    }

}

// =========================================
// RENDER TABLE
// =========================================

function renderTable(list) {

    const tbody = document.getElementById("complaintsTable");

    tbody.innerHTML = "";

    if (list.length === 0) {

        tbody.innerHTML = `
        <tr>
            <td colspan="8" class="text-center">
                No complaints found.
            </td>
        </tr>
        `;

        return;

    }

    list.forEach(c => {

        tbody.innerHTML += `

<tr>

<td>#${c.id}</td>

<td>${c.full_name}</td>

<td>${c.department || "-"}</td>

<td>${c.category || "-"}</td>

<td>

<span class="badge
${getPriorityColor(c.priority)}">

${c.priority}

</span>

</td>

<td>

<span class="badge
${getStatusColor(c.status)}">

${c.status}

</span>

</td>

<td>

${new Date(c.created_at).toLocaleDateString()}

</td>

<td>

<button
class="btn btn-sm btn-info me-1"
onclick="viewComplaint(${c.id})">

<i class="bi bi-eye"></i>

</button>

<button
class="btn btn-sm btn-success me-1"
onclick="updateComplaint(${c.id})">

<i class="bi bi-pencil"></i>

</button>

<button
class="btn btn-sm btn-danger"
onclick="deleteComplaint(${c.id})">

<i class="bi bi-trash"></i>

</button>

</td>

</tr>

`;

    });

}

// =========================================
// BADGE COLORS
// =========================================

function getPriorityColor(priority) {

    switch (priority) {

        case "High":
            return "bg-danger";

        case "Medium":
            return "bg-warning text-dark";

        case "Low":
            return "bg-success";

        default:
            return "bg-secondary";

    }

}

function getStatusColor(status) {

    switch (status) {

        case "Resolved":
            return "bg-success";

        case "In Progress":
            return "bg-primary";

        case "Pending":
            return "bg-warning text-dark";

        default:
            return "bg-secondary";

    }

}
// =========================================
// SEARCH & FILTER
// =========================================

function filterComplaints() {

    const search = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const department = document
        .getElementById("departmentFilter")
        .value
        .toLowerCase();

    const status = document
        .getElementById("statusFilter")
        .value
        .toLowerCase();

    const priority = document
        .getElementById("priorityFilter")
        .value
        .toLowerCase();

    filteredComplaints = complaints.filter(c => {

        const searchMatch =
            c.id.toString().includes(search) ||
            c.full_name.toLowerCase().includes(search) ||
            c.title.toLowerCase().includes(search);

        const departmentMatch =
            department === "" ||
            (c.department || "").toLowerCase() === department;

        const statusMatch =
            status === "" ||
            c.status.toLowerCase() === status;

        const priorityMatch =
            priority === "" ||
            c.priority.toLowerCase() === priority;

        return (
            searchMatch &&
            departmentMatch &&
            statusMatch &&
            priorityMatch
        );

    });

    renderTable(filteredComplaints);

}

// =========================================
// VIEW COMPLAINT
// =========================================

function viewComplaint(id) {

    const complaint = complaints.find(c => c.id == id);

    if (!complaint) return;

    document.getElementById("viewId").textContent =
        complaint.id;

    document.getElementById("viewStudent").textContent =
        complaint.full_name;

    document.getElementById("viewTitle").textContent =
        complaint.title;

    document.getElementById("viewDescription").textContent =
        complaint.description;

    document.getElementById("viewDepartment").textContent =
        complaint.department || "-";

    document.getElementById("viewCategory").textContent =
        complaint.category || "-";

    document.getElementById("viewPriority").textContent =
        complaint.priority;

    document.getElementById("viewStatus").textContent =
        complaint.status;

    document.getElementById("viewDate").textContent =
        new Date(
            complaint.created_at
        ).toLocaleString();

    const modal = new bootstrap.Modal(
        document.getElementById("viewComplaintModal")
    );

    modal.show();

}

// =========================================
// REFRESH TABLE
// =========================================

function refreshTable() {

    filterComplaints();

}
// =========================================
// UPDATE COMPLAINT STATUS
// =========================================

async function updateComplaint(id) {

    const complaint = complaints.find(c => c.id == id);

    if (!complaint) return;

    const status = prompt(
`Update Complaint Status

Available Status

Pending
In Progress
Resolved

Current Status: ${complaint.status}`,
complaint.status);

    if (!status) return;

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                status: status

            })

        });

        const data = await response.json();

        if (data.success) {

            alert("Complaint updated successfully.");

            loadComplaints();

        } else {

            alert(data.message || "Update failed.");

        }

    } catch (err) {

        console.error(err);

        alert("Server error.");

    }

}

// =========================================
// DELETE COMPLAINT
// =========================================

async function deleteComplaint(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this complaint?"
    );

    if (!confirmed) return;

    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        });

        const data = await response.json();

        if (data.success) {

            alert("Complaint deleted successfully.");

            loadComplaints();

        } else {

            alert(data.message || "Delete failed.");

        }

    } catch (err) {

        console.error(err);

        alert("Server error.");

    }

}

// =========================================
// ADD COMPLAINT BUTTON
// =========================================

const addComplaintBtn = document.getElementById("addComplaintBtn");

if (addComplaintBtn) {

    addComplaintBtn.addEventListener("click", () => {

        window.location.href = "../student/report.html";

    });

}
// =========================================
// SECTION 4 - FINAL SETUP
// =========================================

// Refresh complaints after update/delete
async function refreshComplaints() {
    await loadComplaints();
}

// Loading indicator
function showLoading() {

    const tbody = document.getElementById("complaintsTable");

    tbody.innerHTML = `
        <tr>
            <td colspan="8" class="text-center py-5">
                <div class="spinner-border text-primary"></div>
                <p class="mt-2 mb-0">Loading complaints...</p>
            </td>
        </tr>
    `;

}

// Empty table message
function showEmptyMessage() {

    const tbody = document.getElementById("complaintsTable");

    tbody.innerHTML = `
        <tr>
            <td colspan="8" class="text-center text-muted py-5">
                <i class="bi bi-inbox fs-1"></i>
                <h5 class="mt-3">No Complaints Found</h5>
            </td>
        </tr>
    `;

}

// Override renderTable for empty state
const originalRender = renderTable;

renderTable = function (list) {

    if (!list || list.length === 0) {
        showEmptyMessage();
        return;
    }

    originalRender(list);

};

// Filter Button
const filterBtn = document.getElementById("filterBtn");

if (filterBtn) {

    filterBtn.addEventListener("click", () => {

        filterComplaints();

    });

}

// Refresh every 30 seconds
setInterval(() => {

    loadComplaints();

}, 30000);

// Console message
console.log("✅ ResolveX Complaint Management Loaded");