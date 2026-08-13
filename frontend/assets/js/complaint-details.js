// =====================================
// ResolveX Complaint Details
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    setupSaveButton();

    setupAttachment();

});

// -----------------------------
// Save
// -----------------------------

function setupSaveButton(){

    const saveBtn = document.getElementById("saveBtn");

    if(!saveBtn) return;

    saveBtn.addEventListener("click",()=>{

        const status =
            document.querySelectorAll("select")[0].value;

        const department =
            document.querySelectorAll("select")[1].value;

        const priority =
            document.querySelectorAll("select")[2].value;

        alert(
`Complaint Updated Successfully!

Status : ${status}

Department : ${department}

Priority : ${priority}`
        );

    });

}

// -----------------------------
// Attachment
// -----------------------------

function setupAttachment(){

    const attachmentBtn =
        document.querySelector(".btn-outline-primary");

    if(!attachmentBtn) return;

    attachmentBtn.addEventListener("click",()=>{

        alert("Attachment Preview will open here.");

    });

}