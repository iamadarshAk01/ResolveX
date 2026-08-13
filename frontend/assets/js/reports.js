// =========================================
// ResolveX Reports Page
// =========================================

document.addEventListener("DOMContentLoaded", () => {

    animateCounters();

    loadStatusChart();

    loadDepartmentChart();

    setupExportButtons();

});

// =========================================
// Counter Animation
// =========================================

function animateCounters(){

    document.querySelectorAll(".counter").forEach(counter=>{

        const target = Number(counter.innerText);

        let count = 0;

        const increment = Math.ceil(target/40);

        const timer = setInterval(()=>{

            count += increment;

            if(count >= target){

                counter.innerText = target;

                clearInterval(timer);

            }else{

                counter.innerText = count;

            }

        },25);

    });

}

// =========================================
// Complaint Status Chart
// =========================================

function loadStatusChart(){

    const ctx = document.getElementById("statusChart");

    if(!ctx) return;

    new Chart(ctx,{

        type:"doughnut",

        data:{

            labels:[
                "Resolved",
                "Pending",
                "Rejected"
            ],

            datasets:[{

                data:[98,38,20],

                backgroundColor:[
                    "#198754",
                    "#ffc107",
                    "#dc3545"
                ]

            }]

        },

        options:{
            responsive:true,
            plugins:{
                legend:{
                    position:"bottom"
                }
            }
        }

    });

}

// =========================================
// Department Chart
// =========================================

function loadDepartmentChart(){

    const ctx = document.getElementById("departmentChart");

    if(!ctx) return;

    new Chart(ctx,{

        type:"bar",

        data:{

            labels:[
                "Computer Lab",
                "Library",
                "Hostel",
                "Transport",
                "Accounts"
            ],

            datasets:[{

                label:"Complaints",

                data:[
                    45,
                    30,
                    22,
                    18,
                    15
                ]

            }]

        },

        options:{
            responsive:true,
            scales:{
                y:{
                    beginAtZero:true
                }
            }
        }

    });

}

// =========================================
// Export Buttons
// =========================================

function setupExportButtons(){

    const excelBtn=document.querySelector(".btn-success");

    const pdfBtn=document.querySelector(".btn-danger");

    if(excelBtn){

        excelBtn.addEventListener("click",()=>{

            alert("Excel Export will be connected to backend.");

        });

    }

    if(pdfBtn){

        pdfBtn.addEventListener("click",()=>{

            alert("PDF Export will be connected to backend.");

        });

    }

}