// ================================
// ResolveX Settings Page
// ================================

document.addEventListener("DOMContentLoaded", () => {

    const saveBtn = document.querySelector(".btn-success");

    saveBtn.addEventListener("click", () => {

        const college =
            document.querySelector("input[type='text']").value;

        if(college.trim()===""){

            alert("College Name cannot be empty.");

            return;

        }

        alert("Settings Saved Successfully!");

    });

    // Download Backup

    const downloadBtn =
        document.querySelector(".btn-primary");

    downloadBtn.addEventListener("click",()=>{

        alert("Backup download feature will be connected to backend.");

    });

    // Restore Backup

    const restoreBtn =
        document.querySelector(".btn-outline-primary");

    restoreBtn.addEventListener("click",()=>{

        alert("Restore feature will be connected to backend.");

    });

});