// ======================================
// ResolveX - Departments
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    animateCounters();

    setupButtons();

    setupSearch();

});

// ---------------------------
// Counter Animation
// ---------------------------

function animateCounters(){

    document.querySelectorAll(".counter").forEach(counter=>{

        const target = Number(counter.innerText);

        let count = 0;

        const speed = Math.max(1, Math.ceil(target/40));

        const interval = setInterval(()=>{

            count += speed;

            if(count >= target){

                counter.innerText = target;

                clearInterval(interval);

            }else{

                counter.innerText = count;

            }

        },25);

    });

}

// ---------------------------
// Buttons
// ---------------------------

function setupButtons(){

    // Add Department

    document.querySelector(".btn-primary")
    .addEventListener("click",()=>{

        alert("Add Department feature will be connected to the backend.");

    });

    // View

    document.querySelectorAll(".btn-info")
    .forEach(btn=>{

        btn.addEventListener("click",()=>{

            const row = btn.closest("tr");

            const department = row.cells[1].innerText;

            alert("Viewing Department : " + department);

        });

    });

    // Edit

    document.querySelectorAll(".btn-success")
    .forEach(btn=>{

        btn.addEventListener("click",()=>{

            const row = btn.closest("tr");

            const department = row.cells[1].innerText;

            alert("Edit Department : " + department);

        });

    });

    // Delete

    document.querySelectorAll(".btn-danger")
    .forEach(btn=>{

        btn.addEventListener("click",()=>{

            const row = btn.closest("tr");

            const department = row.cells[1].innerText;

            if(confirm(`Delete ${department}?`)){

                row.remove();

                alert("Department Deleted");

            }

        });

    });

}

// ---------------------------
// Search
// ---------------------------

function setupSearch(){

    const searchBox = document.querySelector("input");

    searchBox.addEventListener("keyup",()=>{

        const value = searchBox.value.toLowerCase();

        document.querySelectorAll("tbody tr").forEach(row=>{

            const department = row.cells[1].innerText.toLowerCase();

            const head = row.cells[2].innerText.toLowerCase();

            if(department.includes(value) || head.includes(value)){

                row.style.display="";

            }else{

                row.style.display="none";

            }

        });

    });

}